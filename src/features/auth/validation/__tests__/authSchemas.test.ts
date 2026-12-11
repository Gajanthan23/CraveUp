import { loginSchema, registerSchema } from '../authSchemas';

describe('loginSchema', () => {
  it('accepts valid credentials, trims username, and preserves password without complexity rules', () => {
    const result = loginSchema.safeParse({
      username: '  emilys  ',
      password: ' abc ',
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual({
        username: 'emilys',
        password: ' abc ',
      });
    }
  });

  it('rejects blank username and empty password', () => {
    const result = loginSchema.safeParse({
      username: '   ',
      password: '',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      expect(fieldErrors.username).toContain('Username is required.');
      expect(fieldErrors.password).toContain('Password is required.');
    }
  });
});

describe('registerSchema', () => {
  it('accepts a valid registration payload and trims non-password fields', () => {
    const result = registerSchema.safeParse({
      firstName: ' Kavindu ',
      lastName: ' Perera ',
      username: ' kavindu23 ',
      email: ' kavindu@example.com ',
      password: ' craveup26 ',
      confirmPassword: ' craveup26 ',
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual({
        firstName: 'Kavindu',
        lastName: 'Perera',
        username: 'kavindu23',
        email: 'kavindu@example.com',
        password: ' craveup26 ',
        confirmPassword: ' craveup26 ',
      });
    }
  });

  it('rejects invalid email, short username, short password, and mismatched confirmation', () => {
    const result = registerSchema.safeParse({
      firstName: '  ',
      lastName: '',
      username: 'ab',
      email: 'kavindu@invalid',
      password: 'short',
      confirmPassword: 'different',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      expect(fieldErrors.firstName).toContain('First name is required.');
      expect(fieldErrors.lastName).toContain('Last name is required.');
      expect(fieldErrors.username).toContain('Username must be between 3 and 30 characters.');
      expect(fieldErrors.email).toContain('Enter a valid email address.');
      expect(fieldErrors.password).toContain('Password must be at least 8 characters.');
      expect(fieldErrors.confirmPassword).toContain('Passwords do not match.');
    }
  });

  it('rejects usernames longer than 30 characters', () => {
    const result = registerSchema.safeParse({
      firstName: 'Kavindu',
      lastName: 'Perera',
      username: 'a'.repeat(31),
      email: 'kavindu@example.com',
      password: 'password123',
      confirmPassword: 'password123',
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.flatten().fieldErrors.username).toContain(
        'Username must be between 3 and 30 characters.',
      );
    }
  });
});
