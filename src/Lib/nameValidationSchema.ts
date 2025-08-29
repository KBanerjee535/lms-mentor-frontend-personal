import { z } from 'zod';

import { messages } from './messages';

export const nameValidationSchema = z
.string()
.trim()
.min(1, messages.errorMessages.required)
