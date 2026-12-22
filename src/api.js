import { logger } from './logger'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

async function request(path) {
  const url = `${API_URL}${path}`
  const startedAt = performance.now()

  logger.debug('API request started', { method: 'GET', path })

  let response
  try {
    response = await fetch(url)
  } catch (error) {
    logger.error('API request failed', {
      method: 'GET',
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
      method: 'GET',
      path,
      status: response.status,
      durationMs: Number((performance.now() - startedAt).toFixed(2)),
    })

    throw error
  }

  logger.info('API request completed', {
    method: 'GET',
    path,
    status: response.status,
    durationMs: Number((performance.now() - startedAt).toFixed(2)),
  })

  return response.json()
}

export function getHouses() {
  return request('/houses')
}

export function getHouse(id) {
  return request(`/houses/${id}`)
}
