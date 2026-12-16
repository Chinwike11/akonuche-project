import { useEffect, useState } from 'react'

// The "waiter": every page uses this to talk to the back end.
export async function api(path, { method = 'GET', body } = {}) {
  let token
  try { token = JSON.parse(sessionStorage.getItem('akonuche-session'))?.token } catch { /* not logged in */ }
  const offline = 'Cannot reach the server. Is the back end running?'
  let res
  try {
    res = await fetch('/api' + path, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      body: body && JSON.stringify(body),
    })
  } catch { throw new Error(offline) }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || offline)
  return data
}

// Load a list when a page opens. reload() fetches it again after a change.
export function useApi(path) {
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const reload = () => api(path).then(r => { setData(r.data); setError('') }).catch(e => setError(e.message))
  useEffect(() => { reload() }, [path])
  // act() sends a change, then refreshes the list
  const act = (url, method, body) => api(url, { method, body }).then(() => reload()).then(() => true).catch(e => { setError(e.message); return false })
  return { data, error, reload, act }
}
