const STORAGE_NAMESPACE = 'app_secure_storage';

interface StoragePayload {
  token: string;
  userId: string;
  expiresAt: number;
}

const getStorage = (): Record<string, StoragePayload> => {
  const raw = localStorage.getItem(STORAGE_NAMESPACE);
  if (!raw) {
    return {};
  }

  try {
    return JSON.parse(raw) as Record<string, StoragePayload>;
  } catch (error) {
    console.warn('Failed to parse secure storage payload', error);
    return {};
  }
};

const setStorage = (payload: Record<string, StoragePayload>) => {
  localStorage.setItem(STORAGE_NAMESPACE, JSON.stringify(payload));
};

export const secureStorage = {
  saveSession(key: string, data: StoragePayload) {
    const storage = getStorage();
    storage[key] = data;
    setStorage(storage);
  },
  getSession(key: string) {
    const storage = getStorage();
    const session = storage[key];

    if (!session) {
      return null;
    }

    if (Date.now() > session.expiresAt) {
      this.deleteSession(key);
      return null;
    }

    return session;
  },
  deleteSession(key: string) {
    const storage = getStorage();
    if (storage[key]) {
      delete storage[key];
      setStorage(storage);
    }
  },
};
