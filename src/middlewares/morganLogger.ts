import morgan from 'morgan';
import type { StreamOptions } from 'morgan';
import { logger } from '../utils';
import { config } from '../config';

const stream: StreamOptions = {
  write: (message: string) => logger.http(message.trim()),
};

const skip = (): boolean => {
  return config.env === 'test';
};

export const morganMiddleware = morgan(
  ':remote-addr :method :url :status :res[content-length] - :response-time ms',
  { stream, skip }
);
