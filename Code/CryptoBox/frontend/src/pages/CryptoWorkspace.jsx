
import { useState } from 'react'
import { motion } from 'motion/react'
import { executeCrypto } from '../services/cryptoApi'

import {
  Lock,
  Unlock,
  Search,
  Copy,
  RotateCcw,
  LoaderCircle
} from 'lucide-react'

function CryptoWorkspace({ selectedAlgorithm }) {

  const algorithm = selectedAlgorithm.id
  const color = selectedAlgorithm.color

  const [operation, setOperation] = useState('encrypt')
  const [message, setMessage] = useState('')
  const [key, setKey] = useState(
    algorithm === 'caesar' ? '3' : ''
  )

  const [result, setResult] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  // Opérations disponibles
  const operations = [
    { value: 'encrypt', label: 'Encrypt', icon: Lock },
    { value: 'decrypt', label: 'Decrypt', icon: Unlock }
  ]

  // Force brute uniquement pour César
  if (algorithm === 'caesar') {
    operations.push({
      value: 'brute',
      label: 'Brute Force',
      icon: Search
    })
  }

  // Réinitialisation
  function reset() {
    setMessage('')
    setResult('')
    setError('')
    setCopied(false)
    setOperation('encrypt')
    setKey(algorithm === 'caesar' ? '3' : '')
  }

  // Copier le résultat
  async function copyResult() {

    try {
      await navigator.clipboard.writeText(result)
      setCopied(true)

      setTimeout(() => {
        setCopied(false)
      }, 2000)

    } catch {
      setError('Unable to copy the result.')
    }
  }

  // Communication avec Flask
  async function execute() {

    setLoading(true)
    setError('')
    setResult('')
    setCopied(false)

    try {

      const data = await executeCrypto(
        algorithm,
        operation,
        message,
        key
      )

      // Résultats de la force brute
      if (operation === 'brute') {

        setResult(
          `${data.message}\n\nDetected key: ${data.key}`
        )
        

      } else {

        setResult(data)

      }

    } catch (err) {

      setError(err.message)

    } finally {

      setLoading(false)

    }
  }

  return (

    <div
      className="relative w-full"
      style={{ '--accent': color }}
    >

      {/* Choix de l'opération */}

      <label
        className="block text-xs tracking-widest mb-4"
        style={{ color }}
      >
        SELECT OPERATION
      </label>

      <div className="flex flex-wrap gap-3">

        {operations.map(item => {

          const Icon = item.icon
          const active = operation === item.value

          return (

            <motion.button

              key={item.value}
              type="button"
              disabled={loading}

              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.95 }}

              onClick={() => {
                setOperation(item.value)
                setResult('')
                setError('')
                setCopied(false)
              }}

              style={{
                borderColor: active ? color : '#374151',
                color: active ? color : '#9ca3af',
                backgroundColor: active
                  ? `${color}15`
                  : 'transparent'
              }}

              className="flex items-center gap-2
                px-5 py-3 rounded-xl border
                transition-all disabled:opacity-50"
            >

              <Icon size={18} />

              {item.label}

            </motion.button>

          )
        })}

      </div>

      {/* Message et résultat */}

      <div className="grid grid-cols-1
        md:grid-cols-2 gap-6 mt-7">

        {/* Message */}

        <div>

          <label
            htmlFor="crypto-message"
            className="block text-xs
              tracking-widest mb-3"
            style={{ color }}
          >
            INPUT MESSAGE
          </label>

          <textarea

            id="crypto-message"

            value={message}

            disabled={loading}

            onChange={e => {
              setMessage(
                e.target.value
                  .toUpperCase()
                  .replace(/[^A-Z]/g, '')
              )
              setResult('')
              setError('')
            }}

            placeholder="Enter your message..."

            style={{
              borderColor: `${color}40`
            }}

            className="w-full h-40 resize-none
              bg-[#030509] border rounded-xl
              p-4 text-white outline-none
              focus:ring-1
              focus:ring-[var(--accent)]
              font-mono"
          />

          <p className="text-gray-500 text-xs mt-2">

            {message.length} characters

          </p>

        </div>

        {/* Résultat */}

        <div>

          <label
            htmlFor="crypto-result"
            className="block text-xs
              tracking-widest mb-3"
            style={{ color }}
          >
            OUTPUT RESULT
          </label>

          <textarea

            id="crypto-result"

            value={result}

            readOnly

            placeholder="Your result will appear here..."

            style={{
              color: color,
              borderColor: `${color}40`
            }}

            className="w-full h-40 resize-none
              bg-[#030509] border rounded-xl
              p-4 outline-none font-mono"
          />

          <button

            type="button"

            disabled={!result || loading}

            onClick={copyResult}

            style={{ color }}

            className="flex items-center gap-2
              mt-2 text-xs
              hover:brightness-150
              disabled:opacity-30"
          >

            <Copy size={15} />

            {copied ? 'Copied!' : 'Copy result'}

          </button>

        </div>

      </div>

      {/* Clé dynamique */}

      {operation !== 'brute' && (

        <div className="mt-7">

          <label
            htmlFor="crypto-key"
            className="block text-xs
              tracking-widest mb-3"
            style={{ color }}
          >

            03 — {
              algorithm === 'caesar'
                ? 'SHIFT KEY (1–25)'
                : algorithm === 'substitution'
                  ? 'SUBSTITUTION KEY (26 LETTERS)'
                  : 'KEYWORD'
            }

          </label>

          <input

            id="crypto-key"

            type={
              algorithm === 'caesar'
                ? 'number'
                : 'text'
            }

            min={algorithm === 'caesar' ? 1 : undefined}

            max={algorithm === 'caesar' ? 25 : undefined}

            maxLength={
              algorithm === 'substitution'
                ? 26
                : undefined
            }

            value={key}

            disabled={loading}

            onChange={e => {

              setKey(
                algorithm === 'caesar'
                  ? e.target.value
                  : e.target.value
                      .toUpperCase()
                      .replace(/[^A-Z]/g, '')
              )

              setResult('')
              setError('')

            }}

            placeholder={
              algorithm === 'caesar'
                ? 'Enter a number from 1 to 25'
                : algorithm === 'substitution'
                  ? 'Enter 26 unique letters'
                  : 'Enter your keyword'
            }

            style={{
              borderColor: `${color}40`
            }}

            className="w-full bg-[#030509]
              border rounded-xl p-4
              text-white outline-none
              focus:ring-1
              focus:ring-[var(--accent)]
              font-mono"
          />

          {/* Indication pour la substitution */}

          {algorithm === 'substitution' && (

            <p className="text-gray-500 text-xs mt-2">

              {key.length}/26 letters — No duplicates allowed.

            </p>

          )}

        </div>

      )}

      {/* Information force brute */}

      {operation === 'brute' && (

        <div
          style={{
            color,
            borderColor: `${color}30`,
            backgroundColor: `${color}08`
          }}

          className="mt-7 p-4 rounded-xl
            border text-sm"
        >

          

        </div>

      )}

      {/* Information transposition */}

      {algorithm === 'transposition' && (

        <p className="text-gray-500 text-xs mt-4">

          Incomplete rows are padded with X characters.

        </p>

      )}

      {/* Affichage des erreurs */}

      {error && (

        <div
          role="alert"
          className="mt-6 p-4 rounded-xl
            bg-red-500/10 border
            border-red-500/30 text-red-400
            text-sm"
        >

          {error}

        </div>

      )}

      {/* Boutons principaux */}

      <div className="flex gap-4 mt-8">

        <motion.button

          type="button"

          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}

          onClick={execute}

          disabled={
            !message ||
            loading ||
            (operation !== 'brute' && !key)
          }

          style={{
            background: `linear-gradient(
              135deg, ${color}, #2563eb
            )`,
            boxShadow: `0 0 25px ${color}30`
          }}

          className="flex-1 flex items-center
            justify-center gap-3 py-4
            rounded-xl font-bold text-white
            disabled:opacity-40
            disabled:cursor-not-allowed"
        >

          {loading ? (

            <>
              <LoaderCircle
                size={20}
                className="animate-spin"
              />

              PROCESSING...
            </>

          ) : operation === 'encrypt' ? (

            <>
              <Lock size={18} />
              ENCRYPT MESSAGE
            </>

          ) : operation === 'decrypt' ? (

            <>
              <Unlock size={18} />
              DECRYPT MESSAGE
            </>

          ) : (

            <>
              <Search size={18} />
              RUN BRUTE FORCE
            </>

          )}

        </motion.button>

        {/* Réinitialisation */}

        <motion.button

          type="button"

          onClick={reset}

          disabled={loading}

          aria-label="Reset workspace"

          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}

          style={{
            color,
            borderColor: `${color}40`
          }}

          className="px-5 rounded-xl border
            hover:bg-white/5
            disabled:opacity-40"
        >

          <RotateCcw size={21} />

        </motion.button>

      </div>

      {/* Note */}

      

    </div>

  )
}

export default CryptoWorkspace
