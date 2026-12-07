import { useState } from 'react'
import { FileText, Upload, GitCompare, Search, Fingerprint, RotateCcw } from 'lucide-react'
import { motion } from 'motion/react'

import {
  hashText,
  hashFile,
  compareFiles,
  findPassword
} from '../services/tp3Api'

import {
  Tabs,
  Field,
  FileDrop,
  ErrorBox,
  ActionButton,
  ResultBox,
  Details
} from '../components/crypto/tp3Ui'

const tabs = [
  { value: 'text', label: 'Text', icon: FileText },
  { value: 'file', label: 'File', icon: Upload },
  { value: 'compare', label: 'Compare Files', icon: GitCompare },
  { value: 'password', label: 'Find Password', icon: Search }
]


function HashWorkspace({ selectedAlgorithm }) {

  const color = selectedAlgorithm.color

  const [tab, setTab] = useState('text')

  const [text, setText] = useState('')
  const [file1, setFile1] = useState(null)
  const [file2, setFile2] = useState(null)
  const [hashInput, setHashInput] = useState('')

  const [result, setResult] = useState('')
  const [details, setDetails] = useState('')
  const [comparison, setComparison] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function clearOutput() {
    setResult('')
    setDetails('')
    setComparison(null)
    setError('')
  }

  function reset() {
    setText('')
    setFile1(null)
    setFile2(null)
    setHashInput('')
    clearOutput()
  }

  function changeTab(value) {
    setTab(value)
    clearOutput()
  }

  // Le texte vide est autorisé pour l'onglet Text
  const ready = {
    text: true,
    file: Boolean(file1),
    compare: Boolean(file1 && file2),
    password: /^[0-9a-fA-F]{64}$/.test(hashInput)
  }[tab]

  async function execute() {

    setLoading(true)
    clearOutput()

    try {

      if (tab === 'text') {
        setResult(await hashText(text))
      }

      if (tab === 'file') {
        setResult(await hashFile(file1))
        setDetails(`${file1.name} (${file1.size} bytes)`)
      }

      if (tab === 'compare') {
        setComparison(await compareFiles(file1, file2))
      }

      if (tab === 'password') {
        setResult(await findPassword(hashInput))
        setDetails('Tested every combination from AAAA to ZZZZ.')
      }

    } catch (err) {

      setError(err.message)

    } finally {

      setLoading(false)

    }
  }

  const buttonLabel = {
    text: 'HASH TEXT',
    file: 'HASH FILE',
    compare: 'COMPARE FILES',
    password: 'SEARCH PASSWORD'
  }[tab]

  const buttonIcon = {
    text: Fingerprint,
    file: Fingerprint,
    compare: GitCompare,
    password: Search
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

      <div className="mt-7">

        {tab === 'text' && (
          <Field
            id="hash-text"
            label="INPUT TEXT (EMPTY TEXT IS ALLOWED)"
            value={text}
            onChange={v => { setText(v); clearOutput() }}
            placeholder="Enter your text..."
            hint={`${text.length} characters`}
            textarea
            color={color}
            disabled={loading}
          />
        )}

        {tab === 'file' && (
          <FileDrop
            id="hash-file"
            label="FILE"
            file={file1}
            onChange={f => { setFile1(f); clearOutput() }}
            color={color}
            disabled={loading}
          />
        )}

        {tab === 'compare' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FileDrop
              id="hash-file-1"
              label="FIRST FILE"
              file={file1}
              onChange={f => { setFile1(f); clearOutput() }}
              color={color}
              disabled={loading}
            />
            <FileDrop
              id="hash-file-2"
              label="SECOND FILE"
              file={file2}
              onChange={f => { setFile2(f); clearOutput() }}
              color={color}
              disabled={loading}
            />
          </div>
        )}

        {tab === 'password' && (
          <Field
            id="hash-password"
            label="SHA-256 HASH (64 HEX CHARACTERS)"
            value={hashInput}
            onChange={v => {
              setHashInput(v.replace(/[^0-9a-fA-F]/g, '').toLowerCase())
              clearOutput()
            }}
            placeholder="Paste the hash of a 4-letter password..."
            hint={`${hashInput.length}/64 characters — password of 4 uppercase letters`}
            maxLength={64}
            textarea
            color={color}
            disabled={loading}
          />
        )}

      </div>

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

        {/* Verdict de la comparaison */}
        {tab === 'compare' && comparison && (

          <div>

            <div
              role="status"
              className={`p-5 rounded-xl border text-center
                text-xl font-bold tracking-widest
                ${comparison.identical
                  ? 'bg-green-500/10 border-green-500/40 text-green-400'
                  : 'bg-red-500/10 border-red-500/40 text-red-400'}`}
            >
              {comparison.identical ? 'IDENTICAL' : 'MODIFIED'}
            </div>

            <Details
              text={
                `${file1?.name}\n${comparison.hash_1}\n\n` +
                `${file2?.name}\n${comparison.hash_2}`
              }
            />

          </div>

        )}

        {tab !== 'compare' && (

          <>
            <ResultBox
              label={tab === 'password' ? 'PASSWORD FOUND' : 'SHA-256 HASH'}
              value={result}
              color={color}
              big={tab === 'password'}
            />

            <Details text={details} />
          </>

        )}

      </div>

    </div>
  )
}

export default HashWorkspace
