
const API_URL = "http://127.0.0.1:5000/api/crypto"

export async function executeCrypto(
  algorithm,
  operation,
  message,
  key
) {
  const response = await fetch(API_URL, {
    method: "POST",

    headers: {
      "Content-Type": "application/json"
    },

    body: JSON.stringify({
      algorithm,
      operation,
      message,
      key
    })
  })

  const data = await response.json()

  if (!response.ok || !data.success) {
    throw new Error(data.error || "An error occurred")
  }

  return data.result
}
