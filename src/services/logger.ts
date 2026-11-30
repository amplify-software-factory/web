type LogContext = Record<string, string | number | boolean | null | undefined>

// WARNING: never pass credentials, tokens, emails or full request payloads (universal §6, §12.3). Log
// identifiers, not content.
function write(level: 'info' | 'warn' | 'error', message: string, context?: LogContext): void {
  const line = JSON.stringify({ level, message, timestamp: new Date().toISOString(), ...context })

  if (level === 'error') {
    // biome-ignore lint/suspicious/noConsole: this module *is* the logging boundary.
    console.error(line)
    return
  }
  // biome-ignore lint/suspicious/noConsole: this module *is* the logging boundary.
  console.log(line)
}

export const logger = {
  error: (message: string, context?: LogContext) => write('error', message, context),
  info: (message: string, context?: LogContext) => write('info', message, context),
  warn: (message: string, context?: LogContext) => write('warn', message, context),
}
