const BASE_URL = 'http://localhost:8080'

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, options)
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const message = data?.message || data?.error || `HTTP ${res.status}`
    throw new Error(message)
  }
  return data
}

export async function createUser(payload) {
  return request('/v1/lionbook/usuario', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export async function listUsers() {
  return request('/v1/lionbook/usuario', { method: 'GET' })
}

export async function getUser(id) {
  return request(`/v1/lionbook/usuario/${id}`, { method: 'GET' })
}

export async function updateUser(id, payload) {
  return request(`/v1/lionbook/usuario/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export async function deleteUser(id) {
  return request(`/v1/lionbook/usuario/${id}`, { method: 'DELETE' })
}

export async function loginWithCredentials(login, senha) {
  const result = await listUsers()
  // Try to find users array under common keys
  let items = null
  if (Array.isArray(result)) items = result
  else if (Array.isArray(result?.dados)) items = result.dados
  else if (Array.isArray(result?.data)) items = result.data
  else if (Array.isArray(result?.usuarios)) items = result.usuarios
  else if (Array.isArray(result?.result)) items = result.result
  else if (result && typeof result === 'object') {
    // look for first array value in object
    const firstArray = Object.values(result).find((v) => Array.isArray(v))
    if (firstArray) items = firstArray
  }

  if (!Array.isArray(items)) return null

  const loginInput = String(login || '').trim()
  const senhaInput = String(senha || '').trim()

  const found = items.find((u) => {
    const uLogin = String(u.login ?? u.usuario ?? u.username ?? '').trim()
    const uSenha = String(u.senha ?? u.password ?? '').trim()
    return uLogin === loginInput && uSenha === senhaInput
  })

  return found || null
}
