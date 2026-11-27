
import { useState } from 'react'
import { motion } from 'motion/react'
import { Code2, Menu, X } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
  { name: 'Home', href: '#home' },
  { name: 'Laboratory', href: '#laboratory' },
  { name: 'Challenge', href: '#challenge' },
  { name: 'About', href: '#about' },
]
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 left-0 w-full z-50 px-4 md:px-10 py-4"
    >
      <nav className="max-w-7xl mx-auto flex items-center
        justify-between px-5 py-3 rounded-2xl
        bg-[#071525]/70 backdrop-blur-xl
        border border-cyan-500/20
        shadow-[0_0_25px_rgba(0,200,255,0.08)]">

        {/* Logo */}
        <a href="#home" className="flex items-center gap-3">
          <img
            src="/images/twinminds-logo.png"
            alt="TwinMinds"
            className="w-12 h-12 rounded-full object-cover"
          />

          <div>
            <h2 className="text-cyan-400 font-bold tracking-wider">
              CRYPTOBOX
            </h2>

            <p className="text-[10px] text-violet-400 tracking-[0.3em]">
              TWINMINDS
            </p>
          </div>
        </a>

        {/* Navigation ordinateur */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              whileHover={{ y: -3 }}
              className="relative text-sm text-gray-300
                hover:text-cyan-400 transition-colors group"
            >
              {link.name}

              <span className="absolute -bottom-2 left-0
                w-0 h-[2px] bg-cyan-400
                group-hover:w-full transition-all duration-300
                shadow-[0_0_10px_#00c8ff]" />
            </motion.a>
          ))}
        </div>

        {/* GitHub */}
        <motion.a
          href="https://github.com/manelzan10/Projet-Bio"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="hidden md:flex items-center gap-2
            px-4 py-2 rounded-lg
            border border-violet-500/40
            text-violet-400 hover:bg-violet-500/10
            transition-all"
        >
          <Code2 size={18} />
          GitHub
        </motion.a>

        {/* Bouton mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu de navigation"
          aria-expanded={menuOpen}
          className="md:hidden text-cyan-400"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

      </nav>

      {/* Menu mobile */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mt-3 p-5 rounded-xl
            bg-[#071525]/95 backdrop-blur-xl
            border border-cyan-500/20"
        >
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block py-3 text-gray-300
                hover:text-cyan-400"
            >
              {link.name}
            </a>
          ))}
        </motion.div>
      )}
    </motion.header>
  )
}

export default Navbar

