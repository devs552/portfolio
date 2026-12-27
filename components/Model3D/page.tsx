"use client"
import { Suspense, useEffect, useRef, useState } from "react"
import { Canvas, useFrame, useThree } from "@react-three/fiber"
import { Bounds, OrbitControls, useAnimations, useGLTF, useTexture } from "@react-three/drei"
import { useReducedMotion } from "framer-motion"
import { MathUtils, SRGBColorSpace, type Group } from "three"

const MODEL = "/model.glb" // put your file at public/model.glb

function Model() {
  const ref = useRef<Group>(null)
  const { scene, animations } = useGLTF(MODEL)
  const { actions, names } = useAnimations(animations, ref)
  const still = useReducedMotion()
  useEffect(() => { if (!still && names[0]) actions[names[0]]?.play() }, [actions, names, still])
  return <group ref={ref}><primitive object={scene} /></group>
}

// 2.5D portrait: your photo pushed forward using a depth map
function Portrait() {
    const width = useThree((s) => s.viewport.width)
  const ref = useRef<Group>(null)
  const still = useReducedMotion()
  const [photo, depth] = useTexture(["/portrait.png", "/depth.png"])
  photo.colorSpace = SRGBColorSpace
  useFrame(({ pointer, clock }, delta) => {
    const g = ref.current
    if (!g || still) return
    const t = clock.elapsedTime
    g.rotation.y = MathUtils.damp(g.rotation.y, pointer.x * 0.35 + Math.sin(t * 0.6) * 0.12, 4, delta)
    g.rotation.x = MathUtils.damp(g.rotation.x, -pointer.y * 0.12, 4, delta)
    g.position.y = Math.sin(t) * 0.04
  })
  return (
   <group ref={ref} scale={Math.min(1, width / 4)}>
      <mesh>
        <planeGeometry args={[4, 4, 256, 256]} />
        <meshStandardMaterial color="black" emissive="white" emissiveMap={photo} map={photo}
          displacementMap={depth} displacementScale={0.7} displacementBias={-0.35}
          alphaTest={0.5} toneMapped={false} />
      </mesh>
    </group>
  )
}

export default function Model3D() {
  const [found, setFound] = useState(false)
  const still = useReducedMotion()
  useEffect(() => { fetch(MODEL, { method: "HEAD" }).then(r => setFound(r.ok)).catch(() => {}) }, [])
  return (
    <div className="h-[520px] w-full" aria-label="3D portrait of Abdullah">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 4, 5]} intensity={2} color="#f9a8d4" />
        <Suspense fallback={null}>
          {found ? <Bounds fit clip observe margin={1.1}><Model /></Bounds> : <Portrait />}
        </Suspense>
        {found && <OrbitControls enableZoom={false} enablePan={false} autoRotate={!still} autoRotateSpeed={1.2} />}
      </Canvas>
    </div>
  )
}