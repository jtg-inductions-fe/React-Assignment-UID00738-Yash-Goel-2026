import type { Action, ThunkAction } from '@reduxjs/toolkit';
import { configureStore } from '@reduxjs/toolkit';

import UserAuthReducer from '@store/authSlice/auth.slice';
import UserSearchReducer from '@store/userSearchSlice/userSearch.slice';

export const store = configureStore({
    reducer: {
        userSearch: UserSearchReducer,
        userAuth: UserAuthReducer,
    },
});

// Infer the type of `store`
export type AppStore = typeof store;
export type RootState = ReturnType<AppStore['getState']>;
// Infer the `AppDispatch` type from the store itself
export type AppDispatch = AppStore['dispatch'];
// Define a reusable type describing thunk functions
export type AppThunk<ThunkReturnType = void> = ThunkAction<
    ThunkReturnType,
    RootState,
    unknown,
    Action
>;
