
import { motion } from 'motion/react'
import { ArrowRight, ShieldCheck, Terminal } from 'lucide-react'
import Particles from '../animations/Particles'

function Home() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center
        overflow-hidden px-8 md:px-16 pt-32 pb-16"
    >
     <Particles />

      {/* Halos lumineux */}
      <div className="absolute top-20 left-0 w-96 h-96
        bg-cyan-500/10 rounded-full blur-[140px]
        pointer-events-none" />

      <div className="absolute bottom-0 right-0 w-96 h-96
        bg-violet-600/20 rounded-full blur-[150px]
        pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto
        grid grid-cols-1 lg:grid-cols-2
        items-center gap-12">

        {/* Partie gauche */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <div className="inline-flex items-center gap-2
            border border-cyan-500/30 rounded-full
            px-4 py-2 text-cyan-400 text-xs
            bg-cyan-500/5 mb-8">

            <ShieldCheck size={16} />
            INTERACTIVE CRYPTOGRAPHY LAB

          </div>

          <p className="text-violet-400 tracking-[0.4em]
            text-sm mb-5">
            TWINMINDS PRÉSENTE
          </p>

          <h1 className="text-4xl sm:text-5xl xl:text-7xl
            font-bold bg-gradient-to-r from-cyan-400
            via-blue-500 to-purple-500
            bg-clip-text text-transparent">

            CRYPTOBOX

          </h1>

          <h2 className="text-2xl md:text-3xl
            text-white mt-5">
            Développé par Silya SADI et Manel ZANOUN
          </h2>

          <p className="text-gray-400 text-lg
            leading-relaxed mt-6 max-w-lg">

             CryptoBox est un projet de cryptographie interactive 
             réalisé dans le cadre du module de Biométrie.

          </p>

          {/* Boutons */}
          <div className="flex flex-wrap gap-4 mt-10">

            <motion.a
              href="#laboratory"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3
                px-6 py-4 rounded-xl
                bg-gradient-to-r from-cyan-500
                to-blue-600 text-white font-semibold
                shadow-[0_0_30px_rgba(0,200,255,0.25)]"
            >
              Explore Laboratory
              <ArrowRight size={19} />
            </motion.a>

            <motion.a
              href="#challenge"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-3
                px-6 py-4 rounded-xl
                border border-violet-500/50
                text-violet-400 hover:bg-violet-500/10"
            >
              <Terminal size={19} />
              Start Challenge
            </motion.a>

          </div>

          

        </motion.div>

        {/* Partie droite : logo */}
        <motion.div
          className="relative flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5 }}
        >

          <div className="absolute inset-10
            bg-violet-600/10 blur-[100px]
            rounded-full" />

          <motion.img
            src="/images/twinminds-logo.png"
            alt="TwinMinds emblem"
            className="relative w-full max-w-[600px]
              object-contain"
            animate={{ y: [0, -18, 0] }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />

        </motion.div>

      </div>

    </section>
  )
}

export default Home
