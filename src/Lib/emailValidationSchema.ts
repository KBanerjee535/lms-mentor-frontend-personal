import { z } from 'zod';

import { messages } from './messages';

export const emailValidationSchema = z
  .string()
  .trim()
  .min(1, messages.errorMessages.required)
  .refine(
    (value) => {
      if (!value) {
        return true;
      }
      if (value === '') {
        return true;
      }
      return /@.*\.com$/.test(value);
    },
    {
      message: messages.errorMessages.email
    }
  );
