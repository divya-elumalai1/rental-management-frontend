const levels = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
}

const configuredLevel = import.meta.env.VITE_LOG_LEVEL || (import.meta.env.DEV ? 'debug' : 'warn')
const minimumLevel = levels[configuredLevel] ?? levels.warn

function log(level, message, metadata = {}) {
  if (levels[level] < minimumLevel) {
    return
  }

  const entry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...metadata,
  }

  console[level](entry)
}

export const logger = {
  debug: (message, metadata) => log('debug', message, metadata),
  info: (message, metadata) => log('info', message, metadata),
  warn: (message, metadata) => log('warn', message, metadata),
  error: (message, metadata) => log('error', message, metadata),
}
