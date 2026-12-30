import { logger } from './logger'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

async function request(path, options = {}) {
  const url = `${API_URL}${path}`
  const startedAt = performance.now()
  const method = options.method || 'GET'

  logger.debug('API request started', { method, path })

  let response
  try {
    response = await fetch(url, {
      ...options,
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...options.headers,
      },
    })
  } catch (error) {
    logger.error('API request failed', {
      method,
      path,
      durationMs: Number((performance.now() - startedAt).toFixed(2)),
      error: error.message,
    })
    throw error
  }

  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    const error = new Error(body.message || 'Unable to complete the request.')

    logger.warn('API request returned an error', {
      method,
      path,
      status: response.status,
      durationMs: Number((performance.now() - startedAt).toFixed(2)),
    })

    throw error
  }

  logger.info('API request completed', {
    method,
    path,
    status: response.status,
    durationMs: Number((performance.now() - startedAt).toFixed(2)),
  })

  if (response.status === 204) {
    return null
  }

  return response.json()
}

export function getHouses() {
  return request('/houses')
}

export function getHouse(id) {
  return request(`/houses/${id}`)
}

export function createHouse(house) {
  return request('/houses', {
    method: 'POST',
    body: JSON.stringify(house),
  })
}

export function updateHouse(id, house) {
  return request(`/houses/${id}`, {
    method: 'PUT',
    body: JSON.stringify(house),
  })
}

export function deleteHouse(id) {
  return request(`/houses/${id}`, {
    method: 'DELETE',
  })
}
