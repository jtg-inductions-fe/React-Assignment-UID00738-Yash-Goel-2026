import { asyncThunkCreator, buildCreateSlice } from '@reduxjs/toolkit';

import { fetchUserById } from '@services/user.service';
import { SearchState, UserProfile } from '@types';

const initialState: SearchState = {
    data: null,
    loading: false,
    error: null,
};

const createAppSlice = buildCreateSlice({
    creators: { asyncThunk: asyncThunkCreator },
});

const userSearchSlice = createAppSlice({
    name: 'userSearch',
    initialState,
    reducers: (create) => ({
        clearUserSearch: create.reducer((state) => {
            state.data = null;
            state.loading = false;
            state.error = null;
        }),

        getUserProfile: create.asyncThunk<
            UserProfile,
            string,
            { rejectValue: string }
        >(
            async (userId, { rejectWithValue }) => {
                try {
                    return await fetchUserById(userId);
                } catch (err) {
                    const message =
                        err instanceof Error
                            ? err.message
                            : 'An error occurred';
                    return rejectWithValue(message);
                }
            },
            {
                pending: (state) => {
                    state.loading = true;
                    state.error = null;
                },
                fulfilled: (state, action) => {
                    state.loading = false;
                    state.data = action.payload;
                },
                rejected: (state, action) => {
                    state.loading = false;
                    state.error = action.payload ?? 'Unknown error';
                },
            },
        ),
    }),
});

export const { clearUserSearch, getUserProfile } = userSearchSlice.actions;
export default userSearchSlice.reducer;
