import { USER_INFO_STORAGE_KEY, USER_TOKEN_STORAGE_KEY } from '@constants';
import type { AuthenticatedUserProfile } from '@types';

export const saveSession = (
    user: AuthenticatedUserProfile,
    token: string,
): void => {
    try {
        localStorage.setItem(USER_INFO_STORAGE_KEY, JSON.stringify(user));
        localStorage.setItem(USER_TOKEN_STORAGE_KEY, token);
    } catch {
        // Ignore storage errors (quota exceeded, blocked storage) so in-memory auth succeeds
    }
};

export const clearSession = (): void => {
    try {
        localStorage.removeItem(USER_INFO_STORAGE_KEY);
        localStorage.removeItem(USER_TOKEN_STORAGE_KEY);
    } catch {
        // Ignore storage errors so in-memory logout and redirect still complete
    }
};

export const getStoredSession = (): {
    user: AuthenticatedUserProfile;
    token: string;
} | null => {
    try {
        const storedUser = localStorage.getItem(USER_INFO_STORAGE_KEY);
        const storedToken = localStorage.getItem(USER_TOKEN_STORAGE_KEY);

        if (!storedUser || !storedToken) return null;

        const user = JSON.parse(storedUser) as AuthenticatedUserProfile;

        return { user, token: storedToken };
    } catch {
        return null;
    }
};
