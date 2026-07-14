import React from 'react'
import { FaCss3, FaGithub, FaHtml5, FaReact, FaPalette, FaServer } from 'react-icons/fa'
import { RiTailwindCssFill } from 'react-icons/ri'
import { SiJavascript } from 'react-icons/si'

const stackItems = [
  { icon: <FaReact size={24} />, name: 'React', detail: 'Interactive UI systems and reusable components.' },
  { icon: <RiTailwindCssFill size={24} />, name: 'Tailwind CSS', detail: 'Rapid, responsive styling with strong consistency.' },
  { icon: <SiJavascript size={24} />, name: 'JavaScript', detail: 'Modern client-side logic and smooth interactions.' },
  { icon: <FaGithub size={24} />, name: 'GitHub', detail: 'Clean collaboration and version-controlled development.' },
  { icon: <FaCss3 size={24} />, name: 'CSS3', detail: 'Polished layouts, transitions, and visual refinement.' },
  { icon: <FaHtml5 size={24} />, name: 'HTML5', detail: 'Semantic structure with accessibility in mind.' },
]

const Stacks = () => {
  return (
    <section id="experience" className="scroll-mt-24">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-6 shadow-[0_0_60px_rgba(16,185,129,0.05)] md:p-8 lg:p-10">
        <div className="flex items-center gap-4">
          <div className="h-[2px] w-[70px] bg-[#10B981]" />
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#10B981]">Tech stack</p>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
              Tools and systems that help me build with clarity.
            </h2>
            <p className="text-base leading-8 text-slate-300 md:text-lg">
              I enjoy working across the frontend stack, combining performance, structure, and a strong sense of visual detail to deliver interfaces people actually enjoy using.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">Responsive UI</span>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">Design systems</span>
              <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">Fast iteration</span>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {stackItems.map((item) => (
              <div key={item.name} className="rounded-2xl border border-white/10 bg-slate-900/70 p-4 transition duration-300 hover:border-emerald-400/30 hover:bg-slate-800/80">
                <div className="flex items-center gap-3 text-emerald-300">
                  {item.icon}
                  <span className="font-semibold">{item.name}</span>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Stacks