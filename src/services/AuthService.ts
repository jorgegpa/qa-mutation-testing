import { db } from './db';
import type { User } from '../domain/models';

export class AuthService {
  async signup(email: string, passwordHash: string, name: string): Promise<User> {
    if (db.users.find(u => u.email === email)) {
      throw new Error('User already exists');
    }
    const newUser: User = {
      id: Date.now().toString(),
      email,
      passwordHash,
      name
    };
    db.users.push(newUser);
    return newUser;
  }

  async login(email: string, passwordHash: string): Promise<User> {
    const user = db.users.find(u => u.email === email && u.passwordHash === passwordHash);
    if (!user) {
      throw new Error('Invalid credentials');
    }
    return user;
  }

  async resetPassword(email: string, newPasswordHash: string): Promise<void> {
    const user = db.users.find(u => u.email === email);
    if (!user) {
      throw new Error('User not found');
    }
    user.passwordHash = newPasswordHash;
  }

  async getUserById(id: string): Promise<User | undefined> {
    return db.users.find(u => u.id === id);
  }
}
