// ============================================
// CONFIG — logger de Winston + stream para Morgan
// ============================================
import { createLogger, format, transports } from 'winston';
import morgan from 'morgan';

const isDev = process.env['NODE_ENV'] !== 'production';

// Formato de desarrollo: coloreado y legible en consola
const devFormat = format.combine(
  format.colorize(),
  format.timestamp({ format: 'HH:mm:ss' }),
  format.printf(({ timestamp, level, message }) => `[${timestamp}] ${level}: ${message}`)
);

// Formato de producción: JSON estructurado (ideal para agregadores de logs)
const prodFormat = format.combine(format.timestamp(), format.json());

export const logger = createLogger({
  level: isDev ? 'http' : 'warn',
  format: isDev ? devFormat : prodFormat,
  transports: [
    new transports.Console(),
    // Solo en producción: persistir errores en archivo
    ...(isDev
      ? []
      : [new transports.File({ filename: 'logs/error.log', level: 'error' })]),
  ],
});

// Stream que redirige las líneas de Morgan al nivel "http" de Winston
export const morganStream = {
  write: (message: string) => logger.http(message.trim()),
};

// Middleware de Morgan: formato "dev" en desarrollo, "combined" en producción
const morganFormat = isDev ? 'dev' : 'combined';
export const morganMiddleware = morgan(morganFormat, { stream: morganStream });
