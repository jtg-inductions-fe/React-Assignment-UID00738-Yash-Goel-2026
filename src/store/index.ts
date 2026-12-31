export { store } from './store';
export type { AppStore, RootState, AppDispatch, AppThunk } from './store.types';
export { useAppDispatch, useAppSelector } from './hooks';

export {
    clearUserSearch,
    getUserProfile,
    followUser,
} from './userSearchSlice/userSearch.slice';

export { login, logout, clearAuthError } from './authSlice/auth.slice';
