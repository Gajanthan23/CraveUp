import { z } from 'zod';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const loginSchema = z.object({
  username: z.string().trim().min(1, 'Username is required.'),
  // Do not auto-trim passwords or enforce registration complexity rules on login.
  password: z.string().min(1, 'Password is required.'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    firstName: z.string().trim().min(1, 'First name is required.'),
    lastName: z.string().trim().min(1, 'Last name is required.'),
    username: z
      .string()
      .trim()
      .min(3, 'Username must be between 3 and 30 characters.')
      .max(30, 'Username must be between 3 and 30 characters.'),
    email: z
      .string()
      .trim()
      .min(1, 'Email is required.')
      .refine((value) => EMAIL_PATTERN.test(value), {
        message: 'Enter a valid email address.',
      }),
    // Do not auto-trim passwords; enforce minimum length per approved specs.
    password: z.string().min(8, 'Password must be at least 8 characters.'),
    confirmPassword: z.string().min(1, 'Please confirm your password.'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
