// Appels vers les routes RSA et SHA-256 du backend Flask
// Si ton fichier cryptoApi.js utilise une autre adresse, mets la même ici.
const API_URL = 'http://127.0.0.1:5000/api'

async function send(path, options) {

  let response

  try {
    response = await fetch(`${API_URL}${path}`, options)
  } catch {
    throw new Error('Cannot reach the server. Is the Flask backend running?')
  }

  let data

  try {
    data = await response.json()
  } catch {
    throw new Error('Invalid response from the server.')
  }

  if (!response.ok || !data.success) {
    throw new Error(data.error || 'Request failed.')
  }

  return data.result
}

function postJson(path, body) {
  return send(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  })
}

// ---------- RSA ----------

export function rsaKeys(p, q, e) {
  return postJson('/rsa', { operation: 'keys', p, q, e })
}

export function rsaEncrypt(message, e, n) {
  return postJson('/rsa', { operation: 'encrypt', message, e, n })
}

export function rsaDecrypt(numbers, d, n) {
  return postJson('/rsa', { operation: 'decrypt', numbers, d, n })
}

export function rsaCrack(n, e, numbers) {
  return postJson('/rsa', { operation: 'crack', n, e, numbers })
}

// ---------- SHA-256 ----------

export function hashText(message) {
  return postJson('/hash', { operation: 'text', message })
}

export function findPassword(hash) {
  return postJson('/hash', { operation: 'bruteforce', hash })
}

export function hashFile(file) {
  const form = new FormData()
  form.append('file', file)
  return send('/hash/file', { method: 'POST', body: form })
}

export function compareFiles(file1, file2) {
  const form = new FormData()
  form.append('file1', file1)
  form.append('file2', file2)
  return send('/hash/compare', { method: 'POST', body: form })
}
