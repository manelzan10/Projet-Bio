
import { useState } from 'react'
import { motion } from 'motion/react'
import AlgorithmCard from '../components/crypto/AlgorithmCard'
import CryptoModal from '../components/crypto/CryptoModal'


const algorithms = [
  {
    id: 'caesar',
    number: '01',
    title: 'Caesar Cipher',
    description: 'Master the shift.',
    image: '/images/caesar.png',
    color: '#22d3ee'
  },
  {
    id: 'substitution',
    number: '02',
    title: 'Substitution',
    description: 'Transform the code.',
    image: '/images/substitution.png',
    color: '#a78bfa'
  },
  {
    id: 'transposition',
    number: '03',
    title: 'Transposition',
    description: 'Rearrange the order.',
    image: '/images/transposition.png',
    color: '#60a5fa'
  },
  {
    id: 'vigenere',
    number: '04',
    title: 'Vigenère Cipher',
    description: 'Unlock the power of the key.',
    image: '/images/vigenere.svg',
    color: '#f472b6'
  },
  {
    id: 'rsa',
    number: '05',
    title: 'RSA Cipher',
    description: 'Public and private keys.',
    image: '/images/rsa.svg',
    color: '#22d3ee'
  },
  {
    id: 'sha256',
    number: '06',
    title: 'SHA-256 Hash',
    description: 'Fingerprint any data.',
    image: '/images/sha256.svg',
    color: '#34d399'
  }


]


function Laboratory() {

  const [selected, setSelected] = useState(null)

  return (

    <section
      id="laboratory"
      className="relative min-h-screen
        px-6 md:px-16 py-28 overflow-hidden"
    >

      {/* Halos décoratifs */}
      <div className="absolute top-20 left-0
        w-72 h-72 bg-cyan-500/10
        blur-[120px] rounded-full
        pointer-events-none"
      />

      <div className="absolute bottom-20 right-0
        w-72 h-72 bg-violet-600/10
        blur-[120px] rounded-full
        pointer-events-none"
      />

      {/* En-tête */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative text-center mb-16"
      >

        

        <h2 className="text-3xl md:text-5xl
          font-bold bg-gradient-to-r
          from-cyan-400 via-blue-400
          to-violet-500
          bg-clip-text text-transparent">

          CRYPTO LABORATORY

        </h2>

        

      </motion.div>

      {/* Galerie des algorithmes */}
      <div className="relative grid grid-cols-1
        sm:grid-cols-2 lg:grid-cols-4
        gap-8 max-w-[1200px]
        mx-auto justify-items-center">

        {algorithms.map(algo => (

          <AlgorithmCard
            key={algo.id}
            number={algo.number}
            title={algo.title}
            description={algo.description}
            image={algo.image}
            color={algo.color}
            onClick={() => setSelected(algo)}
          />

        ))}

      </div>

       
      <CryptoModal
        algorithm={selected}
        onClose={() => setSelected(null)}
      />
      {/* Bas de section */}
      <div className="relative text-center mt-16">

        <p className="text-gray-500 text-xs
          tracking-[4px]">

          THE EVOLUTION CONTINUES

        </p>

        <p className="text-gray-600 text-sm mt-3">

          More algorithms coming soon.

        </p>

      </div>

    </section>
  )
}

export default Laboratory
