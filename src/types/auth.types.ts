import { AuthenticatedUserProfile } from './user.types';

export interface AuthState {
    user: AuthenticatedUserProfile | null;
    token: string | null;
    status: 'idle' | 'loading' | 'succeeded' | 'failed';
    error: string | null;
}
export interface LoginCredentials {
    username: string;
    token: string;
}
