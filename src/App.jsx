import './App.css'
import Navbar from './component/Navbar'
import Intro from './component/Intro'
import About from './component/About'
import Stacks from './component/Stacks'
import Works from './component/Works'
import Message from './component/Message'

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#04070d] text-slate-50">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.15),_transparent_32%),radial-gradient(circle_at_80%_20%,_rgba(56,189,248,0.12),_transparent_25%)]" />
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col px-4 pb-16 pt-24 sm:px-6 lg:px-8">
        <Navbar />
        <main className="space-y-8 md:space-y-12">
          <Intro />
          <About />
          <Stacks />
          <Works />
          <Message />
        </main>
      </div>
    </div>
  )
}

export default App
