
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X } from 'lucide-react'
import CryptoWorkspace from '../../pages/CryptoWorkspace'
import RsaWorkspace from '../../pages/RsaWorkspace'
import HashWorkspace from '../../pages/HashWorkspace'

// Espace de travail propre à chaque algorithme
// (les algorithmes absents de cette liste utilisent CryptoWorkspace)
const workspaces = {
  rsa: RsaWorkspace,
  sha256: HashWorkspace
}

function CryptoModal({ algorithm, onClose }) {

  const Workspace = algorithm
    ? (workspaces[algorithm.id] || CryptoWorkspace)
    : null

  useEffect(() => {

    if (!algorithm) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }

  }, [algorithm, onClose])

  return (

    <AnimatePresence>

      {algorithm && (

        <motion.div

          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}

          onClick={onClose}

          className="fixed inset-0 z-[100]
            bg-black/80 backdrop-blur-lg
            flex items-center justify-center
            p-4 md:p-8"
        >

          <motion.div

            role="dialog"
            aria-modal="true"
            aria-label={algorithm.title}

            initial={{
              opacity: 0,
              scale: 0.85,
              y: 40
            }}

            animate={{
              opacity: 1,
              scale: 1,
              y: 0
            }}

            exit={{
              opacity: 0,
              scale: 0.85,
              y: 40
            }}

            transition={{ duration: 0.3 }}

            onClick={e => e.stopPropagation()}

            style={{
              borderColor: `${algorithm.color}60`,
              boxShadow: `0 0 70px ${algorithm.color}20`
            }}

            className="relative w-full max-w-5xl
              max-h-[90vh] overflow-y-auto
              bg-[#07111f] border rounded-3xl
              p-5 md:p-8"
          >

            {/* En-tête */}
            <div className="flex items-center
              justify-between gap-4 mb-6">

              <div className="flex items-center gap-4">

                <img
                  src={algorithm.image}
                  alt={algorithm.title}
                  className="w-16 h-16
                    rounded-xl object-cover"
                />

                <div>

                  <p className="text-gray-500
                    text-xs tracking-[3px] mb-2">
                    CRYPTOBOX / WORKSPACE
                  </p>

                  <h2
                    className="text-xl md:text-3xl
                      font-bold"
                    style={{ color: algorithm.color }}
                  >
                    {algorithm.title}
                  </h2>

                </div>

              </div>

              {/* Bouton fermer */}
              <motion.button

                type="button"
                aria-label="Close workspace"

                whileHover={{ rotate: 90 }}
                whileTap={{ scale: 0.9 }}

                onClick={onClose}

                className="p-3 rounded-full
                  border border-gray-700
                  text-gray-400 hover:text-white
                  hover:border-cyan-400"
              >
                <X size={22} />
              </motion.button>

            </div>

            {/* Espace de chiffrement */}
            <Workspace
              key={algorithm.id}
              selectedAlgorithm={algorithm}
            />

          </motion.div>

        </motion.div>

      )}

    </AnimatePresence>

  )
}

export default CryptoModal
