"use client"
import { useState } from "react"
import Image from "next/image"
import dynamic from "next/dynamic"
import { Sora } from "next/font/google"
import { AnimatePresence, MotionConfig, motion, useScroll } from "framer-motion"
import { ExternalLink, Github, Linkedin, Mail } from "lucide-react"
import type { IconType } from "react-icons"
import { FaAws, FaCode, FaRobot } from "react-icons/fa6"
import { SiCss, SiDocker, SiExpress, SiGit, SiHtml5, SiJavascript, SiMongodb, SiMysql, SiNodedotjs, SiNextdotjs, SiPython, SiReact, SiRedux, SiTailwindcss, SiTypescript } from "react-icons/si"
import profile from "@/app/images/1000055113.png"
import { projects } from "@/data/project/page"

const Model3D = dynamic(() => import("@/components/Model3D/page"), { ssr: false })
const display = Sora({ subsets: ["latin"] })

const NAME = "Abdullah Baig"
const GITHUB = "https://github.com/devs552"
const LINKEDIN = "https://www.linkedin.com/in/abdullah-baig-b81564126/"
const EMAIL = "mailto:abdullah.baig1998@gmail.com"
const filters = ["All", "Platform", "Business", "Commerce", "Website"]
const links = [["GitHub", GITHUB, Github], ["LinkedIn", LINKEDIN, Linkedin], ["Email", EMAIL, Mail]] as const
const skills: Record<string, [string, IconType][]> = {
  Frontend: [["React.js", SiReact], ["Next.js", SiNextdotjs], ["TypeScript", SiTypescript], ["JavaScript", SiJavascript], ["Tailwind CSS", SiTailwindcss], ["Redux", SiRedux], ["HTML5", SiHtml5], ["CSS3", SiCss]],
  Backend: [["Node.js", SiNodedotjs], ["Express", SiExpress], ["Python", SiPython], ["REST APIs", FaCode], ["AI integrations", FaRobot]],
  "Data and delivery": [["MongoDB", SiMongodb], ["MySQL", SiMysql], ["AWS", FaAws], ["Docker", SiDocker], ["Git", SiGit]],
}
const stack = Object.values(skills).flat()

const ease = [0.22, 1, 0.36, 1] as const
const reveal = { initial: { opacity: 0, y: 40 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.7, ease } }
const rise = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }
const button = "inline-block rounded-full px-7 py-3 font-medium transition hover:-translate-y-0.5"
const primary = `${button} bg-gradient-to-r from-violet-600 to-pink-500 text-white shadow-lg shadow-pink-500/25`
const ghost = `${button} border border-white/15 text-white hover:bg-white/10`
const h2 = `${display.className} text-3xl font-bold text-white md:text-4xl`

export default function Home() {
  const [filter, setFilter] = useState("All")
  const { scrollYProgress } = useScroll()
  const shown = projects.filter(p => filter === "All" || p.type === filter)

  return (
    <MotionConfig reducedMotion="user">
      <style>{`html{scroll-behavior:smooth}`}</style>
      <div className="min-h-screen overflow-x-clip bg-[#100e24] text-slate-300">
        <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-gradient-to-r from-pink-500 to-violet-500" />
        <header className="sticky top-3 z-40 mx-auto flex w-[calc(100%-2rem)] max-w-6xl items-center justify-between rounded-full border border-white/10 bg-[#100e24]/70 px-6 py-3 backdrop-blur-xl">
          <a href="#" className={`${display.className} font-bold text-white`}>{NAME}</a>
          <nav className="hidden gap-8 text-sm md:flex">
            {["About", "Projects", "Skills", "Contact"].map(n => <a key={n} href={`#${n.toLowerCase()}`} className="hover:text-pink-300">{n}</a>)}
          </nav>
          <div className="flex gap-4">
            {links.map(([label, href, Icon]) => <a key={label} href={href} aria-label={label} target="_blank" rel="noreferrer" className="hover:text-pink-300"><Icon size={19} /></a>)}
          </div>
        </header>

        <main>
          <section className="mx-auto grid min-h-[88vh] max-w-6xl items-center gap-14 px-6 py-16 lg:grid-cols-[1.15fr_1fr]">
            <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }} className="space-y-7">
              <motion.p variants={rise} className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm">
                <span className="size-2 animate-pulse rounded-full bg-green-400" /> Available for freelance and project work
              </motion.p>
              <motion.h1 variants={rise} className={`${display.className} text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl xl:text-6xl`}>
                I build web products, SaaS platforms and AI automation
              </motion.h1>
              <motion.p variants={rise} className="max-w-xl text-lg leading-8">
                I’m {NAME}, a full-stack developer in Pakistan working with React, Next.js, Node.js and Python. I turn business problems into software that saves time.
              </motion.p>
              <motion.div variants={rise} className="flex flex-wrap gap-3">
                <a href="#projects" className={primary}>See my projects</a>
                <a href={EMAIL} className={ghost}>Work with me</a>
              </motion.div>
              <motion.dl variants={rise} className="flex gap-10 border-t border-white/10 pt-6">
                {[["4+", "years building for the web"], [String(projects.length), "projects to explore"]].map(([n, label]) => (
                  <div key={label}>
                    <dt className={`${display.className} text-3xl font-bold text-white`}>{n}</dt>
                    <dd className="text-sm text-slate-400">{label}</dd>
                  </div>
                ))}
              </motion.dl>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2, ease }} className="relative mx-auto w-full max-w-[520px]">
              <div aria-hidden className="absolute inset-0 rounded-full bg-violet-600/30 blur-[90px]" />
              {/* Square arch: fits the portrait on every screen and hides its flat bottom edge */}
              <div className="relative aspect-square overflow-hidden rounded-b-[2rem] rounded-t-full border border-white/10 bg-gradient-to-b from-violet-500/50 via-violet-900/30 to-pink-500/30 [&>div]:!h-full [&>div]:translate-y-[3%]">
                <Model3D />
              </div>
              <motion.p animate={{ y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity }} className="absolute -bottom-5 left-4 rounded-2xl border border-white/10 bg-[#100e24]/90 px-5 py-3 text-sm text-white backdrop-blur">
                <FaRobot className="mr-2 inline text-cyan-300" />AI and business automation
              </motion.p>
            </motion.div>
          </section>

          <div aria-hidden className="overflow-hidden border-y border-white/10 bg-white/[0.03] py-5">
            <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 35, repeat: Infinity, ease: "linear" }} className="flex w-max">
              {[...stack, ...stack].map(([name, Icon], i) => <span key={i} className="flex items-center gap-2 px-7 text-lg text-slate-400"><Icon className="text-pink-300" />{name}</span>)}
            </motion.div>
          </div>

          <div className="mx-auto max-w-6xl px-6">
            <motion.section {...reveal} id="about" className="grid scroll-mt-24 items-center gap-12 py-24 md:grid-cols-[1fr_1.4fr]">
              <div className="rounded-[2rem] bg-gradient-to-br from-violet-500 to-pink-500 p-[3px]">
                <Image src={profile} alt={NAME} className="aspect-square rounded-[1.85rem] object-cover" />
              </div>
              <div className="space-y-5 text-lg leading-8">
                <h2 className={h2}>About me</h2>
                <p>I have 4+ years of experience building web products with React, Next.js and Node.js, from the interface to the API and database.</p>
                <p>My work includes online shops with checkout, admin dashboards, a call center CRM, learning platforms and company websites. I run A Square Hub.</p>
                <a href="/resume.pdf" target="_blank" className={ghost}>Download resume</a>
              </div>
            </motion.section>

            <section id="projects" className="scroll-mt-24 py-24">
              <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
                <h2 className={h2}>Projects</h2>
                <div className="flex flex-wrap gap-2">
                  {filters.map(f => <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f} className={`rounded-full px-4 py-2 text-sm transition ${filter === f ? "bg-white text-[#100e24]" : "bg-white/5 hover:bg-white/10"}`}>{f}</button>)}
                </div>
              </div>
              <motion.div layout className="grid gap-7 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {shown.map(p => (
                    <motion.article layout key={p.repo} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} whileHover={{ y: -6 }} className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] transition-colors hover:border-pink-400/50">
                      <div className="relative aspect-[16/10] overflow-hidden bg-white">
                        <Image src={p.preview} alt={`${p.title} desktop preview`} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-top transition duration-700 group-hover:scale-105" />
                      </div>
                      <div className="flex flex-1 flex-col gap-4 p-6">
                        <h3 className={`${display.className} text-xl font-semibold text-white`}>{p.title}</h3>
                        <p className="flex-1">{p.about}</p>
                        <ul className="flex flex-wrap gap-2 text-xs text-violet-200">
                          {p.stack.map(s => <li key={s} className="rounded-full bg-violet-500/15 px-3 py-1">{s}</li>)}
                        </ul>
                        <div className="flex gap-6 text-sm font-medium text-white">
                          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-pink-300">Live demo <ExternalLink size={14} /></a>}
                          <a href={`${GITHUB}/${p.repo}`} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-pink-300">Code <Github size={14} /></a>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            </section>

            <motion.section {...reveal} id="skills" className="scroll-mt-24 py-24">
              <h2 className={`${h2} mb-10`}>Skills</h2>
              <div className="grid gap-6 md:grid-cols-3">
                {Object.entries(skills).map(([group, items]) => (
                  <div key={group} className="rounded-3xl border border-white/10 bg-white/[0.04] p-6">
                    <h3 className={`${display.className} mb-5 font-semibold text-white`}>{group}</h3>
                    <ul className="space-y-3">
                      {items.map(([name, Icon]) => <li key={name} className="flex items-center gap-3"><Icon aria-hidden className="text-xl text-pink-300" />{name}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </motion.section>

            <motion.section {...reveal} id="contact" className="mb-24 scroll-mt-24 space-y-6 rounded-[2.5rem] bg-gradient-to-br from-violet-700 to-pink-600 px-6 py-20 text-center text-white">
              <h2 className={`${display.className} text-3xl font-bold md:text-5xl`}>Have a project in mind?</h2>
              <p className="text-lg">Send me an email or message me on LinkedIn.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <a href={EMAIL} className={`${button} bg-white text-[#100e24]`}>Email me</a>
                <a href={LINKEDIN} target="_blank" rel="noreferrer" className={ghost}>Message on LinkedIn</a>
              </div>
            </motion.section>
          </div>
        </main>
        <footer className="border-t border-white/10 py-8 text-center text-sm">© {new Date().getFullYear()} {NAME}</footer>
      </div>
    </MotionConfig>
  )
}