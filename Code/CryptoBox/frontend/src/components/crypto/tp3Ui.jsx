import { useState } from 'react'
import { motion } from 'motion/react'
import { Copy, Upload, LoaderCircle } from 'lucide-react'

// Onglets
export function Tabs({ tabs, value, onChange, color, disabled }) {

  return (

    <div className="flex flex-wrap gap-3">

      {tabs.map(tab => {

        const Icon = tab.icon
        const active = value === tab.value

        return (

          <motion.button

            key={tab.value}
            type="button"
            disabled={disabled}

            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}

            onClick={() => onChange(tab.value)}

            style={{
              borderColor: active ? color : '#374151',
              color: active ? color : '#9ca3af',
              backgroundColor: active ? `${color}15` : 'transparent'
            }}

            className="flex items-center gap-2
              px-5 py-3 rounded-xl border
              transition-all disabled:opacity-50"
          >

            <Icon size={18} />

            {tab.label}

          </motion.button>

        )
      })}

    </div>
  )
}


// Champ de saisie (input ou textarea)
export function Field({
  id, label, value, onChange, placeholder,
  color, disabled, textarea, hint, maxLength
}) {

  const style = { borderColor: `${color}40` }

  const className = `w-full bg-[#030509] border rounded-xl
    p-4 text-white outline-none focus:ring-1
    focus:ring-[var(--accent)] font-mono`

  return (

    <div>

      <label
        htmlFor={id}
        className="block text-xs tracking-widest mb-3"
        style={{ color }}
      >
        {label}
      </label>

      {textarea ? (

        <textarea
          id={id}
          value={value}
          disabled={disabled}
          maxLength={maxLength}
          placeholder={placeholder}
          onChange={e => onChange(e.target.value)}
          style={style}
          className={`${className} h-32 resize-none`}
        />

      ) : (

        <input
          id={id}
          type="text"
          inputMode="text"
          autoComplete="off"
          value={value}
          disabled={disabled}
          maxLength={maxLength}
          placeholder={placeholder}
          onChange={e => onChange(e.target.value)}
          style={style}
          className={className}
        />

      )}

      {hint && (
        <p className="text-gray-500 text-xs mt-2">{hint}</p>
      )}

    </div>
  )
}


// Zone de dépôt de fichier
export function FileDrop({ id, label, file, onChange, color, disabled }) {

  const [over, setOver] = useState(false)

  return (

    <div>

      <p
        className="block text-xs tracking-widest mb-3"
        style={{ color }}
      >
        {label}
      </p>

      <label

        htmlFor={id}

        onDragOver={e => {
          e.preventDefault()
          setOver(true)
        }}

        onDragLeave={() => setOver(false)}

        onDrop={e => {
          e.preventDefault()
          setOver(false)

          const dropped = e.dataTransfer.files[0]

          if (!disabled && dropped) {
            onChange(dropped)
          }
        }}

        style={{
          borderColor: over ? color : `${color}50`,
          backgroundColor: over ? `${color}10` : 'transparent'
        }}

        className="flex flex-col items-center
          justify-center gap-2 h-36 border-2
          border-dashed rounded-xl cursor-pointer
          text-gray-400 text-sm text-center px-4"
      >

        <Upload size={24} style={{ color }} />

        {file ? (

          <>
            <span className="text-white font-mono break-all">
              {file.name}
            </span>

            <span className="text-xs text-gray-500">
              {file.size} bytes
            </span>
          </>

        ) : (

          'Drop a file here or click to browse'

        )}

      </label>

      <input
        id={id}
        type="file"
        className="hidden"
        disabled={disabled}
        onChange={e => {
          const chosen = e.target.files[0]

          if (chosen) {
            onChange(chosen)
          }

          e.target.value = ''
        }}
      />

    </div>
  )
}


// Message d'erreur
export function ErrorBox({ error }) {

  if (!error) return null

  return (

    <div
      role="alert"
      className="mt-6 p-4 rounded-xl bg-red-500/10
        border border-red-500/30 text-red-400 text-sm"
    >
      {error}
    </div>
  )
}


// Bouton principal
export function ActionButton({
  onClick, disabled, loading, color, icon: Icon, label
}) {

  return (

    <motion.button

      type="button"

      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}

      onClick={onClick}
      disabled={disabled || loading}

      style={{
        background: `linear-gradient(135deg, ${color}, #2563eb)`,
        boxShadow: `0 0 25px ${color}30`
      }}

      className="w-full flex items-center justify-center
        gap-3 py-4 rounded-xl font-bold text-white
        disabled:opacity-40 disabled:cursor-not-allowed"
    >

      {loading ? (

        <>
          <LoaderCircle size={20} className="animate-spin" />
          PROCESSING...
        </>

      ) : (

        <>
          <Icon size={18} />
          {label}
        </>

      )}

    </motion.button>
  )
}


// Zone de résultat avec bouton Copier
export function ResultBox({ label, value, color, big }) {

  const [copied, setCopied] = useState(false)

  async function copy() {

    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (

    <div>

      <label
        htmlFor="tp3-result"
        className="block text-xs tracking-widest mb-3"
        style={{ color }}
      >
        {label}
      </label>

      <textarea
        id="tp3-result"
        value={value}
        readOnly
        placeholder="Your result will appear here..."
        style={{ color, borderColor: `${color}40` }}
        className={`w-full resize-none bg-[#030509]
          border rounded-xl p-4 outline-none font-mono
          ${big ? 'h-24 text-2xl tracking-widest' : 'h-32'}`}
      />

      <button
        type="button"
        disabled={!value}
        onClick={copy}
        style={{ color }}
        className="flex items-center gap-2 mt-2 text-xs
          hover:brightness-150 disabled:opacity-30"
      >
        <Copy size={15} />
        {copied ? 'Copied!' : 'Copy result'}
      </button>

    </div>
  )
}


// Détails du calcul
export function Details({ text }) {

  if (!text) return null

  return (

    <pre className="mt-4 p-4 rounded-xl bg-[#030509]
      border border-gray-800 text-gray-400 text-xs
      font-mono whitespace-pre-wrap break-all">
      {text}
    </pre>
  )
}
