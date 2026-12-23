import { USER_INFO_STORAGE_KEY, USER_TOKEN_STORAGE_KEY } from '@constants';
import type { AuthenticatedUserProfile } from '@types';

export const saveSession = (
    user: AuthenticatedUserProfile,
    token: string,
): void => {
    localStorage.setItem(USER_INFO_STORAGE_KEY, JSON.stringify(user));
    localStorage.setItem(USER_TOKEN_STORAGE_KEY, token);
};

export const clearSession = (): void => {
    localStorage.removeItem(USER_INFO_STORAGE_KEY);
    localStorage.removeItem(USER_TOKEN_STORAGE_KEY);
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
