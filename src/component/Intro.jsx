import React from 'react'
import { FaArrowRight, FaCode, FaRocket } from 'react-icons/fa'

const Intro = () => {
  return (
    <section id="intro" className="scroll-mt-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-[#07120d] p-8 shadow-[0_0_80px_rgba(16,185,129,0.08)] md:p-10 lg:p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.22),_transparent_40%)]" />

        <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-300">
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-glow" />
              <span>Available for freelance and product work</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl md:text-7xl">
                I’m <span className="bg-gradient-to-r from-emerald-300 via-emerald-500 to-cyan-400 bg-clip-text text-transparent">Adam Jamiu</span>
              </h1>
              <h2 className="text-3xl font-semibold leading-tight text-slate-200 sm:text-4xl md:text-5xl">
                A frontend developer crafting thoughtful digital experiences.
              </h2>
            </div>

            <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
              I build modern interfaces that feel fast, clear, and human. From responsive landing pages to polished dashboards, I focus on the details that make a product memorable.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('works')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
                className="group relative overflow-hidden rounded-full border border-[#10B981] bg-[#10B981] px-5 py-2.5 text-sm font-bold text-[#050505] transition-colors duration-300 md:px-6"
              >
                <span className="absolute inset-y-0 left-0 z-0 w-0 bg-[#34d399] transition-all duration-300 ease-out group-hover:w-full" />
                <span className="relative z-10 inline-flex items-center gap-3">
                  <span>View My Work</span>
                  <FaArrowRight className="transition-transform duration-300 ease-out group-hover:translate-x-2" />
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('message')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
                className="rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition duration-300 hover:border-emerald-400/40 hover:bg-emerald-500/10 md:px-6"
              >
                Let’s Connect
              </button>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <span className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-sm text-slate-300">React</span>
              <span className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-sm text-slate-300">Tailwind CSS</span>
              <span className="rounded-full border border-white/10 bg-slate-900/70 px-3 py-1 text-sm text-slate-300">UI systems</span>
            </div>
          </div>

          <div className="w-full max-w-sm rounded-[1.5rem] border border-emerald-400/20 bg-slate-900/70 p-5 backdrop-blur">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
              <FaRocket />
              <span>Current focus</span>
            </div>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <li className="flex items-start gap-2">
                <FaCode className="mt-1 text-emerald-400" />
                Designing clean, conversion-friendly interfaces for modern brands.
              </li>
              <li className="flex items-start gap-2">
                <FaCode className="mt-1 text-emerald-400" />
                Turning ideas into responsive experiences with thoughtful motion.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Intro