import { combineReducers, configureStore } from '@reduxjs/toolkit';

import UserSearchReducer from './userSearchSlice/userSearch.slice';

export const rootReducer = combineReducers({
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
