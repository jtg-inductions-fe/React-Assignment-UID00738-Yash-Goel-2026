import { asyncThunkCreator, buildCreateSlice } from '@reduxjs/toolkit';

import { Login } from '@services/user.service';
import { AuthenticatedUserProfile } from '@types';
import { AuthState, LoginCredentials } from '@types';

import { clearSession, getStoredSession, saveSession } from './auth.util';

const storedSession = getStoredSession();

const initialState: AuthState = {
    user: storedSession?.user ?? null,
    token: storedSession?.token ?? null,
    status: 'idle',
    error: null,
};

const createAppSlice = buildCreateSlice({
    creators: { asyncThunk: asyncThunkCreator },
});

const authSlice = createAppSlice({
    name: 'userAuth',
    initialState,
    reducers: (create) => ({
        logout: create.reducer((state) => {
            state.user = null;
            state.token = null;
            state.status = 'idle';
            state.error = null;
            clearSession();
        }),

        clearAuthError: create.reducer((state) => {
            state.error = null;
            if (state.status === 'failed') {
                state.status = 'idle';
            }
        }),

        login: create.asyncThunk<
            AuthenticatedUserProfile,
            LoginCredentials,
            { rejectValue: string }
        >(
            async ({ username, token }, { rejectWithValue, signal }) => {
                try {
                    const user = await Login(token, signal);

                    if (
                        user.login.toLowerCase() !==
                        username.trim().toLowerCase()
                    ) {
                        return rejectWithValue(
                            'The entered username does not match the GitHub account associated with this token.',
                        );
                    }

                    return user;
                } catch (error) {
                    if (signal.aborted) {
                        throw error;
                    }

                    return rejectWithValue(
                        error instanceof Error
                            ? error.message
                            : 'Something went wrong during login.',
                    );
                }
            },
            {
                pending: (state) => {
                    state.status = 'loading';
                    state.error = null;
                },
                fulfilled: (state, action) => {
                    state.status = 'succeeded';
                    state.user = action.payload;
                    state.token = action.meta.arg.token;
                    state.error = null;
                    saveSession(action.payload, action.meta.arg.token);
                },
                rejected: (state, action) => {
                    if (action.meta.aborted) {
                        if (state.status === 'loading') {
                            state.status = 'idle';
                        }
                        state.error = null;
                        return;
                    }

                    state.status = 'failed';
                    state.error =
                        action.payload ??
                        action.error.message ??
                        'Something went wrong during login.';
                },
            },
        ),
    }),
});

export const { login, logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
