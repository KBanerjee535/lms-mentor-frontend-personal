import { z } from 'zod';

import { messages } from './messages';

export const passwordValidationSchema = z
  .string()
  .trim()
  .min(6, {
    message: messages.errorMessages.passwordLength(6),
  });
