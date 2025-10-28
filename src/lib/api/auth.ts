import { secureStorage } from '@/lib/storage/secureStorage';
import { mockUser } from '@/lib/mockData';
import { ChangePasswordData, RegisterData, UpdateProfileData, User } from '@/types';

const USERS_KEY = 'auth_users';
const SESSION_KEY = 'auth_session';
const SESSION_TTL = 1000 * 60 * 60 * 24 * 7; // 7 days
const DEFAULT_PASSWORD_HASH = '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8'; // sha256("password")

interface StoredUser extends User {
  passwordHash: string;
}

interface Session {
  token: string;
  userId: string;
}

const simulateLatency = async (min = 150, max = 450) => {
  const delay = Math.floor(Math.random() * (max - min + 1)) + min;
  return new Promise((resolve) => setTimeout(resolve, delay));
};

const toHexString = (buffer: ArrayBuffer) => {
  const byteArray = new Uint8Array(buffer);
  const hexCodes = [...byteArray].map((value) => {
    const hexCode = value.toString(16);
    return hexCode.padStart(2, '0');
  });
  return hexCodes.join('');
};

const hashString = async (value: string) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(value);
  const hash = await crypto.subtle.digest('SHA-256', data);
  return toHexString(hash);
};

const normalizeUser = (user: StoredUser | (User & Partial<StoredUser>)): StoredUser => {
  const normalizedEmail = user.email.toLowerCase();
  const passwordHash = user.passwordHash && user.passwordHash !== 'placeholder' ? user.passwordHash : DEFAULT_PASSWORD_HASH;

  return {
    ...user,
    email: normalizedEmail,
    passwordHash,
  } as StoredUser;
};

const seedUsers = (): StoredUser[] => {
  const seededUser = normalizeUser({ ...mockUser, passwordHash: DEFAULT_PASSWORD_HASH });
  localStorage.setItem(USERS_KEY, JSON.stringify([seededUser]));
  return [seededUser];
};

const loadUsers = (): StoredUser[] => {
  const raw = localStorage.getItem(USERS_KEY);
  if (!raw) {
    return seedUsers();
  }

  try {
    const parsed = JSON.parse(raw) as StoredUser[];
    const normalized = parsed.map((user) => normalizeUser(user));
    localStorage.setItem(USERS_KEY, JSON.stringify(normalized));
    return normalized;
  } catch (error) {
    console.warn('Failed to parse stored users, resetting', error);
    return seedUsers();
  }
};

const saveUsers = (users: StoredUser[]) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const createSession = (userId: string): Session => {
  const token = crypto.randomUUID();
  secureStorage.saveSession(SESSION_KEY, {
    token,
    userId,
    expiresAt: Date.now() + SESSION_TTL,
  });

  return { token, userId };
};

const getStoredSession = (): Session | null => {
  const session = secureStorage.getSession(SESSION_KEY);
  if (!session) {
    return null;
  }

  return {
    token: session.token,
    userId: session.userId,
  };
};

const clearSession = () => {
  secureStorage.deleteSession(SESSION_KEY);
};

type AuthResponse = {
  user: User;
  token: string;
};

const withoutPassword = (user: StoredUser): User => {
  const { passwordHash, ...rest } = user;
  void passwordHash;
  return rest;
};

export const authApi = {
  async register(data: RegisterData): Promise<AuthResponse> {
    await simulateLatency();

    const normalizedEmail = data.email.trim().toLowerCase();
    const users = loadUsers();
    const existingUser = users.find((user) => user.email === normalizedEmail);

    if (existingUser) {
      throw new Error('An account with this email already exists');
    }

    if (data.password !== data.confirmPassword) {
      throw new Error('Passwords do not match');
    }

    const passwordHash = await hashString(data.password);
    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      email: normalizedEmail,
      name: data.name.trim(),
      phone: '',
      address: undefined,
      createdAt: new Date().toISOString(),
      passwordHash,
    };

    const updatedUsers = [...users, newUser];
    saveUsers(updatedUsers);

    const { token } = createSession(newUser.id);

    return {
      user: withoutPassword(newUser),
      token,
    };
  },

  async login(email: string, password: string): Promise<AuthResponse> {
    await simulateLatency();

    const users = loadUsers();
    const emailToFind = email.trim().toLowerCase();
    const existingUser = users.find((user) => user.email === emailToFind);

    if (!existingUser) {
      throw new Error('Unable to find an account with this email');
    }

    const submittedHash = await hashString(password);

    if (submittedHash !== existingUser.passwordHash) {
      throw new Error('Incorrect password');
    }

    const { token } = createSession(existingUser.id);

    return {
      user: withoutPassword(existingUser),
      token,
    };
  },

  async logout(): Promise<void> {
    await simulateLatency();
    clearSession();
  },

  async updateProfile(data: UpdateProfileData): Promise<User> {
    await simulateLatency();

    const session = getStoredSession();
    if (!session) {
      throw new Error('Not authenticated');
    }

    const users = loadUsers();
    const userIndex = users.findIndex((item) => item.id === session.userId);

    if (userIndex === -1) {
      throw new Error('User not found');
    }

    const currentUser = users[userIndex];
    const updatedUser: StoredUser = {
      ...currentUser,
      name: data.name ?? currentUser.name,
      phone: data.phone ?? currentUser.phone,
      address: data.address ?? currentUser.address,
    };

    users[userIndex] = updatedUser;
    saveUsers(users);

    return withoutPassword(updatedUser);
  },

  async changePassword(data: ChangePasswordData): Promise<void> {
    await simulateLatency();

    if (data.newPassword.length < 8) {
      throw new Error('New password must be at least 8 characters long');
    }

    const session = getStoredSession();
    if (!session) {
      throw new Error('Not authenticated');
    }

    const users = loadUsers();
    const userIndex = users.findIndex((item) => item.id === session.userId);

    if (userIndex === -1) {
      throw new Error('User not found');
    }

    const currentUser = users[userIndex];
    const currentPasswordHash = await hashString(data.currentPassword);

    if (currentPasswordHash !== currentUser.passwordHash) {
      throw new Error('Current password is incorrect');
    }

    const newPasswordHash = await hashString(data.newPassword);
    users[userIndex] = {
      ...currentUser,
      passwordHash: newPasswordHash,
    };

    saveUsers(users);
  },

  async getCurrentUser(): Promise<User | null> {
    await simulateLatency();
    const session = getStoredSession();

    if (!session) {
      return null;
    }

    const users = loadUsers();
    const user = users.find((item) => item.id === session.userId);

    return user ? withoutPassword(user) : null;
  },
};
