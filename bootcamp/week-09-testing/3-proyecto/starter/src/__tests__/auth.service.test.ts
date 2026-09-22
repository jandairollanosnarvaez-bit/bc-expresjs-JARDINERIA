jest.mock('../repositories/users.repository');

import bcrypt from 'bcryptjs';
import * as usersRepo from '../repositories/users.repository';
import * as authService from '../services/auth.service';

const mockFindByEmail = usersRepo.findUserByEmail as jest.MockedFunction<typeof usersRepo.findUserByEmail>;
const mockCreateUser = usersRepo.createUser as jest.MockedFunction<typeof usersRepo.createUser>;

const userBase = {
  _id: 'user-id-abc123',
  name: 'Alice',
  email: 'alice@test.com',
  role: 'user' as const,
  password: 'hashed-password',
  createdAt: new Date('2025-01-01'),
  updatedAt: new Date('2025-01-01'),
} as any;

describe('AuthService — Unit Tests', () => {
  describe('register()', () => {
    it('should create a user without returning the password', async () => {
      mockFindByEmail.mockResolvedValue(null);
      mockCreateUser.mockResolvedValue(userBase);

      const result = await authService.register({
        name: 'Alice',
        email: 'alice@test.com',
        password: 'Password1!',
      });

      expect(result).toMatchObject({ name: 'Alice', email: 'alice@test.com' });
      expect(result.password).toBeUndefined();
      expect(mockCreateUser).toHaveBeenCalledWith(expect.objectContaining({ role: 'user' }));
    });

    it('should throw 409 when the email is already registered', async () => {
      mockFindByEmail.mockResolvedValue(userBase);

      await expect(authService.register({
        name: 'Alice',
        email: 'alice@test.com',
        password: 'Password1!',
      })).rejects.toMatchObject({ statusCode: 409 });
      expect(mockCreateUser).not.toHaveBeenCalled();
    });
  });

  describe('login()', () => {
    it('should throw 401 when the user does not exist', async () => {
      mockFindByEmail.mockResolvedValue(null);

      await expect(authService.login({ email: 'missing@test.com', password: 'Password1!' }))
        .rejects.toMatchObject({ statusCode: 401 });
    });

    it('should throw 401 when the password is invalid', async () => {
      mockFindByEmail.mockResolvedValue({ ...userBase, password: await bcrypt.hash('Wrong1!', 1) });

      await expect(authService.login({ email: 'alice@test.com', password: 'Password1!' }))
        .rejects.toMatchObject({ statusCode: 401 });
    });

    it('should return an access token with valid credentials', async () => {
      mockFindByEmail.mockResolvedValue({
        ...userBase,
        password: await bcrypt.hash('Password1!', 1),
      });

      const result = await authService.login({ email: 'alice@test.com', password: 'Password1!' });

      expect(result.accessToken).toEqual(expect.any(String));
    });
  });
});