import { combineReducers, configureStore } from '@reduxjs/toolkit';

import UserAuthReducer from './authSlice/auth.slice';
import UserSearchReducer from './userSearchSlice/userSearch.slice';

export const rootReducer = combineReducers({
    userAuth: UserAuthReducer,
    userSearch: UserSearchReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

export function setupStore(preloadedState?: Partial<RootState>) {
    return configureStore({
        reducer: rootReducer,
        preloadedState,
    });
}

export const store = setupStore();
