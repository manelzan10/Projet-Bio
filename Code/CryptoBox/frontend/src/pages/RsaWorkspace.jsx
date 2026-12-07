import { useState } from 'react'
import { KeyRound, Lock, Unlock, Search, RotateCcw } from 'lucide-react'
import { motion } from 'motion/react'

import {
  rsaKeys,
  rsaEncrypt,
  rsaDecrypt,
  rsaCrack
} from '../services/tp3Api'

import {
  Tabs,
  Field,
  ErrorBox,
  ActionButton,
  ResultBox,
  Details
} from '../components/crypto/tp3Ui'

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'

const tabs = [
  { value: 'keys', label: 'Generate Keys', icon: KeyRound },
  { value: 'encrypt', label: 'Encrypt', icon: Lock },
  { value: 'decrypt', label: 'Decrypt', icon: Unlock },
  { value: 'crack', label: 'Crack RSA', icon: Search }
]

// Garde uniquement les chiffres
const onlyDigits = value => value.replace(/[^0-9]/g, '')

// Garde les chiffres, espaces, virgules et retours à la ligne
const onlyNumberList = value => value.replace(/[^0-9\s,]/g, '')

// Extrait les nombres d'une saisie
const parseNumbers = value => value.match(/\d+/g) || []


function RsaWorkspace({ selectedAlgorithm }) {

  const color = selectedAlgorithm.color

  const [tab, setTab] = useState('keys')

  const [p, setP] = useState('')
  const [q, setQ] = useState('')
  const [e, setE] = useState('')
  const [n, setN] = useState('')
  const [d, setD] = useState('')
  const [word, setWord] = useState('')
  const [numbers, setNumbers] = useState('')

  const [result, setResult] = useState('')
  const [details, setDetails] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function clearOutput() {
    setResult('')
    setDetails('')
    setError('')
  }

  function reset() {
    setP('')
    setQ('')
    setE('')
    setN('')
    setD('')
    setWord('')
    setNumbers('')
    clearOutput()
  }

  function changeTab(value) {
    setTab(value)
    clearOutput()
  }

  // Le bouton est actif seulement si les champs nécessaires sont remplis
  const ready = {
    keys: p && q && e,
    encrypt: word && e && n,
    decrypt: numbers.trim() && d && n,
    crack: numbers.trim() && e && n
  }[tab]

  async function execute() {

    setLoading(true)
    clearOutput()

    try {

      // Générer les clés
      if (tab === 'keys') {

        const keys = await rsaKeys(p, q, e)

        setN(String(keys.n))
        setD(String(keys.d))

        setResult(
          `Public key  : (n = ${keys.n}, e = ${keys.e})\n` +
          `Private key : (n = ${keys.n}, d = ${keys.d})`
        )

        setDetails(
          `n = p × q = ${p} × ${q} = ${keys.n}\n` +
          `φ = (p − 1) × (q − 1) = ${keys.phi}\n` +
          `d : (e × d) mod φ = 1  →  d = ${keys.d}`
        )
      }

      // Chiffrer
      if (tab === 'encrypt') {

        const encrypted = await rsaEncrypt(word, e, n)

        setResult(encrypted.join(' '))

        setDetails(
          word.split('').map((letter, i) =>
            `${letter} (${ALPHABET.indexOf(letter)}) → ${encrypted[i]}`
          ).join('\n')
        )
      }

      // Déchiffrer
      if (tab === 'decrypt') {

        const decrypted = await rsaDecrypt(numbers, d, n)
        const list = parseNumbers(numbers)

        setResult(decrypted)

        setDetails(
          decrypted.split('').map((letter, i) =>
            `${list[i]} → ${ALPHABET.indexOf(letter)} (${letter})`
          ).join('\n')
        )
      }

      // Casser RSA
      if (tab === 'crack') {

        const cracked = await rsaCrack(n, e, numbers)

        setResult(cracked.message)

        setDetails(
          `n = ${n} = ${cracked.p} × ${cracked.q}\n` +
          `φ = (${cracked.p} − 1) × (${cracked.q} − 1) = ${cracked.phi}\n` +
          `d = ${cracked.d}`
        )
      }

    } catch (err) {

      setError(err.message)

    } finally {

      setLoading(false)

    }
  }

  const buttonLabel = {
    keys: 'GENERATE KEYS',
    encrypt: 'ENCRYPT WORD',
    decrypt: 'DECRYPT NUMBERS',
    crack: 'CRACK RSA'
  }[tab]

  const buttonIcon = {
    keys: KeyRound,
    encrypt: Lock,
    decrypt: Unlock,
    crack: Search
  }[tab]

  return (

    <div
      className="relative w-full"
      style={{ '--accent': color }}
    >

      <label
        className="block text-xs tracking-widest mb-4"
        style={{ color }}
      >
        SELECT OPERATION
      </label>

      <Tabs
        tabs={tabs}
        value={tab}
        onChange={changeTab}
        color={color}
        disabled={loading}
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-7">

        {/* Générer les clés */}
        {tab === 'keys' && (
          <>
            <Field
              id="rsa-p" label="p (PRIME)" value={p}
              onChange={v => { setP(onlyDigits(v)); clearOutput() }}
              placeholder="e.g. 61" color={color} disabled={loading}
            />
            <Field
              id="rsa-q" label="q (PRIME)" value={q}
              onChange={v => { setQ(onlyDigits(v)); clearOutput() }}
              placeholder="e.g. 53" color={color} disabled={loading}
            />
            <Field
              id="rsa-e" label="e (PUBLIC EXPONENT)" value={e}
              onChange={v => { setE(onlyDigits(v)); clearOutput() }}
              placeholder="e.g. 17" color={color} disabled={loading}
            />
          </>
        )}

        {/* Chiffrer */}
        {tab === 'encrypt' && (
          <>
            <Field
              id="rsa-n" label="n (PUBLIC KEY)" value={n}
              onChange={v => { setN(onlyDigits(v)); clearOutput() }}
              placeholder="e.g. 3233" color={color} disabled={loading}
            />
            <Field
              id="rsa-e" label="e (PUBLIC KEY)" value={e}
              onChange={v => { setE(onlyDigits(v)); clearOutput() }}
              placeholder="e.g. 17" color={color} disabled={loading}
            />
            <Field
              id="rsa-word" label="WORD (LETTERS A-Z)" value={word}
              onChange={v => {
                setWord(v.toUpperCase().replace(/[^A-Z]/g, ''))
                clearOutput()
              }}
              placeholder="e.g. BSD" color={color} disabled={loading}
            />
          </>
        )}

        {/* Déchiffrer */}
        {tab === 'decrypt' && (
          <>
            <Field
              id="rsa-n" label="n (PRIVATE KEY)" value={n}
              onChange={v => { setN(onlyDigits(v)); clearOutput() }}
              placeholder="e.g. 3233" color={color} disabled={loading}
            />
            <Field
              id="rsa-d" label="d (PRIVATE KEY)" value={d}
              onChange={v => { setD(onlyDigits(v)); clearOutput() }}
              placeholder="e.g. 2753" color={color} disabled={loading}
            />
          </>
        )}

        {/* Casser RSA */}
        {tab === 'crack' && (
          <>
            <Field
              id="rsa-n" label="n (PUBLIC KEY)" value={n}
              onChange={v => { setN(onlyDigits(v)); clearOutput() }}
              placeholder="e.g. 14453" color={color} disabled={loading}
            />
            <Field
              id="rsa-e" label="e (PUBLIC KEY)" value={e}
              onChange={v => { setE(onlyDigits(v)); clearOutput() }}
              placeholder="e.g. 5" color={color} disabled={loading}
            />
          </>
        )}

      </div>

      {/* Nombres chiffrés (déchiffrer et casser) */}
      {(tab === 'decrypt' || tab === 'crack') && (

        <div className="mt-6">

          <Field
            id="rsa-numbers"
            label="ENCRYPTED NUMBERS"
            value={numbers}
            onChange={v => { setNumbers(onlyNumberList(v)); clearOutput() }}
            placeholder="Paste the numbers, separated by spaces..."
            hint={`${parseNumbers(numbers).length} number(s)`}
            textarea
            color={color}
            disabled={loading}
          />

        </div>

      )}

      <ErrorBox error={error} />

      <div className="flex gap-4 mt-8">

        <div className="flex-1">
          <ActionButton
            onClick={execute}
            disabled={!ready}
            loading={loading}
            color={color}
            icon={buttonIcon}
            label={buttonLabel}
          />
        </div>

        <motion.button
          type="button"
          onClick={reset}
          disabled={loading}
          aria-label="Reset workspace"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{ color, borderColor: `${color}40` }}
          className="px-5 rounded-xl border
            hover:bg-white/5 disabled:opacity-40"
        >
          <RotateCcw size={21} />
        </motion.button>

      </div>

      <div className="mt-7">

        <ResultBox
          label={tab === 'crack' ? 'DECRYPTED WORD' : 'OUTPUT RESULT'}
          value={result}
          color={color}
          big={tab === 'crack' || tab === 'decrypt'}
        />

        <Details text={details} />

      </div>

    </div>
  )
}

export default RsaWorkspace
