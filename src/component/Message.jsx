import React from 'react'
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'

const socialLinks = [
  { label: 'Email', icon: <FaEnvelope />, href: 'mailto:adamjamiu229@gmail.com' },
  { label: 'GitHub', icon: <FaGithub />, href: 'https://github.com/sureadam' },
  { label: 'LinkedIn', icon: <FaLinkedin />, href: 'https://linkedin.com' },
  { label: 'Instagram', icon: <FaInstagram />, href: 'https://instagram.com' },
]

const Message = () => {
  return (
    <section id="message" className="scroll-mt-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-emerald-400/20 bg-gradient-to-br from-slate-900 to-slate-950 p-8 shadow-[0_0_80px_rgba(16,185,129,0.08)] md:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(16,185,129,0.20),_transparent_40%)]" />
        <div className="relative">
          <div className="flex items-center gap-4">
            <div className="h-[2px] w-[70px] bg-[#10B981]" />
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#10B981]">Get in touch</p>
          </div>

          <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <p className="max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl">
              If you’re building something thoughtful, I’d love to hear about it.
            </p>

            <a
              href="mailto:adamjamiu229@gmail.com"
              onClick={(e) => {
                e.preventDefault()
                window.location.href = 'mailto:adamjamiu229@gmail.com'
              }}
              className="self-start inline-flex rounded-full border border-[#10B981] bg-[#10B981] px-5 py-2.5 text-sm font-bold text-[#050505] transition-transform duration-300 hover:scale-[1.02]"
            >
              Say hello
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            {socialLinks.map((link) => (
              <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200 transition hover:border-emerald-400/40 hover:bg-emerald-500/10">
                {link.icon}
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Message