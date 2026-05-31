import { describe, it, expect, beforeEach } from 'vitest';
import { AuthService } from '../../services/AuthService';
import { db } from '../../services/db';

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    // Reset DB state for testing
    db.users = [
      { id: 'dummy-id', email: 'dummy@test.com', passwordHash: 'dummyHash', name: 'Dummy' }
    ];
    authService = new AuthService();
  });

  it('should successfully signup a new user', async () => {
    const user = await authService.signup('test@test.com', 'hashed123', 'Test User');
    expect(user).toBeDefined();
    expect(user.email).toBe('test@test.com');
    expect(user.name).toBe('Test User');
    expect(db.users.length).toBe(2);
  });

  it('should throw an error if user already exists on signup', async () => {
    await authService.signup('test@test.com', 'hashed123', 'Test User');
    await expect(authService.signup('test@test.com', 'hashed456', 'Other User'))
      .rejects.toThrow('User already exists');
  });

  it('should successfully login an existing user', async () => {
    await authService.signup('test@test.com', 'hashed123', 'Test User');
    const user = await authService.login('test@test.com', 'hashed123');
    expect(user).toBeDefined();
    expect(user.email).toBe('test@test.com');
  });

  it('should throw an error for invalid login credentials', async () => {
    await authService.signup('test@test.com', 'hashed123', 'Test User');
    await expect(authService.login('test@test.com', 'wrongpass')).rejects.toThrow('Invalid credentials');
    await expect(authService.login('wrong@test.com', 'hashed123')).rejects.toThrow('Invalid credentials');
  });

  it('should reset password successfully', async () => {
    await authService.signup('test@test.com', 'hashed123', 'Test User');
    await authService.resetPassword('test@test.com', 'newHash123');
    
    // Login with new password should succeed
    const user = await authService.login('test@test.com', 'newHash123');
    expect(user).toBeDefined();
  });

  it('should throw error when resetting password for non-existent user', async () => {
    await expect(authService.resetPassword('nonexistent@test.com', 'newHash')).rejects.toThrow('User not found');
  });
  
  it('should get user by id', async () => {
    const created = await authService.signup('test@test.com', 'hashed123', 'Test User');
    const user = await authService.getUserById(created.id);
    expect(user).toBeDefined();
    expect(user?.email).toBe('test@test.com');
  });
});
