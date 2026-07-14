import React from 'react'

const projects = [
  {
    title: 'Fintekk',
    description: 'A polished fintech landing page focused on trust, clarity, and a smooth onboarding experience for modern finance products.',
    stack: ['React', 'Tailwind', 'Vite', 'Responsive'],
    link: 'https://fintekk-seven.vercel.app/',
  },
  {
    title: 'CraveBest Eats',
    description: 'An appetizing food brand experience with bold visuals, clear product messaging, and a fast, modern feel.',
    stack: ['React', 'Tailwind', 'UI design', 'Responsive'],
    link: 'https://cravebesteats.vercel.app/',
  },
  {
    title: 'Studio Launchpad',
    description: 'A refined landing experience for a creative studio, focused on clarity, pacing, and strong conversion moments.',
    stack: ['React', 'Tailwind', 'UI motion'],
    link: '#message',
  },
]

const Works = () => {
  return (
    <section id="works" className="scroll-mt-24">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-6 shadow-[0_0_60px_rgba(16,185,129,0.05)] md:p-8 lg:p-10">
        <div className="flex items-center gap-4">
          <div className="h-[2px] w-[70px] bg-[#10B981]" />
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#10B981]">Selected work</p>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-3">
          {projects.map((project) => (
            <article key={project.title} className="rounded-[1.4rem] border border-white/10 bg-slate-900/70 p-5 transition duration-300 hover:border-emerald-400/30 hover:bg-slate-800/80">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white">{project.title}</h3>
                <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">Preview</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-400">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300">{item}</span>
                ))}
              </div>
              <a
                href={project.link}
                target={project.link.startsWith('http') ? '_blank' : undefined}
                rel={project.link.startsWith('http') ? 'noreferrer' : undefined}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition hover:text-emerald-200"
              >
                {project.link.startsWith('http') ? 'Open live site' : 'Discuss a similar project'}
                <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Works