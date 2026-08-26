import React from 'react'
import portrait from '../images/potrait.jpg'
import { FaCalendar, FaCode, FaDownload, FaStar } from 'react-icons/fa'

const phoneNumber = '+2347047863554';
const messageText = 'Hello Adam, I would love to discuss a project with you.';

const handleBookCall = () => {
  const encodedMessage = encodeURIComponent(messageText);
  window.location.href = `sms:${phoneNumber}?body=${encodedMessage}`;
};

const About = () => {
  return (
    <section id="about" className="scroll-mt-24">
      <div className="rounded-[2rem] border border-white/10 bg-slate-950/60 p-6 shadow-[0_0_60px_rgba(16,185,129,0.05)] md:p-8 lg:p-10">
        <div className="flex items-center gap-4">
          <div className="h-[2px] w-[70px] bg-[#10B981]" />
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#10B981]">About me</p>
        </div>

        <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="mx-auto w-full max-w-[320px] lg:mx-0 lg:w-[38%] lg:max-w-[360px]">
            <div className="overflow-hidden rounded-[1.8rem] border border-white/10 bg-slate-900/70 p-2 shadow-[0_20px_60px_rgba(2,6,23,0.35)]">
              <img
                src={portrait}
                alt="Adam Jamiu"
                className="w-full h-auto rounded-[1.3rem] object-cover object-center sm:h-[320px] md:h-[360px] lg:h-[420px]"
              />
            </div>
          </div>

          <div className="space-y-6 lg:w-[58%]">
            <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
              I turn ideas into interfaces that feel polished, purposeful, and easy to use.
            </h2>
            <p className="text-base leading-8 text-slate-300 md:text-lg">
              I’m a frontend developer focused on creating experiences that balance aesthetics with performance. I enjoy taking product ideas from concept to code and making sure every interaction feels deliberate.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-emerald-400/20 bg-slate-900/70 p-4">
                <div className="flex items-center gap-2 text-emerald-300">
                  <FaCode />
                  <span className="font-semibold">Frontend focus</span>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-400">React, Tailwind, accessibility, and clean component systems.</p>
              </div>
              <div className="rounded-2xl border border-emerald-400/20 bg-slate-900/70 p-4">
                <div className="flex items-center gap-2 text-emerald-300">
                  <FaStar />
                  <span className="font-semibold">Design-minded</span>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-400">Attention to detail, smooth motion, and strong visual hierarchy.</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={handleBookCall}
                className="flex items-center gap-2 rounded-full border border-[#10B981] bg-[#10B981] px-5 py-2.5 text-sm font-bold text-[#050505] transition-transform duration-300 hover:scale-[1.02]"
              >
                <FaCalendar />
                Book a call
              </button>
              <button className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-semibold text-slate-100 transition duration-300 hover:border-emerald-400/40 hover:bg-emerald-500/10">
                <FaDownload />
                Download CV
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About