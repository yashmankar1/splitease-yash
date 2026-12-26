export async function request(path, method = 'GET', body, signal) {
  let response
  try {
    response = await fetch('/api/' + path, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : {},
      body: JSON.stringify(body),
      signal: AbortSignal.any([AbortSignal.timeout(15000), ...(signal ? [signal] : [])]),
    })
  } catch (error) {
    if (method !== 'GET') throw new Error('Could not confirm the change. Refresh the data before trying again.', { cause: error })
    if (error.name === 'TimeoutError') throw new Error('The server took too long to respond.', { cause: error })
    throw new Error('Cannot reach the server. Check your connection.', { cause: error })
  }
  const data = await response.json().catch(() => null)
  if (!response.ok || !data) throw new Error(data?.error || 'Server unavailable. Check that the API is running.')
  return data
}
