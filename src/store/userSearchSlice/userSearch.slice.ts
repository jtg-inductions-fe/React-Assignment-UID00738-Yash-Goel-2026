import { asyncThunkCreator, buildCreateSlice } from '@reduxjs/toolkit';

import {
    fetchUserById,
    followUser as followUserService,
} from '@services/user.service';
import type { FollowState, SearchState, UserProfile } from '@types';

const initialFollowState: FollowState = {
    loading: false,
    error: null,
    isFollowing: false,
};

const initialState: SearchState = {
    data: null,
    loading: false,
    error: null,
    follow: initialFollowState,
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
            state.follow = initialFollowState;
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
                    state.follow = initialFollowState;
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

        followUser: create.asyncThunk<
            void,
            { userId: string; token: string },
            { rejectValue: string }
        >(
            async ({ userId, token }, { rejectWithValue }) => {
                try {
                    await followUserService(userId, token);
                } catch (err) {
                    const message =
                        err instanceof Error
                            ? err.message
                            : 'Failed to follow user';
                    return rejectWithValue(message);
                }
            },
            {
                pending: (state) => {
                    state.follow.loading = true;
                    state.follow.error = null;
                },
                fulfilled: (state) => {
                    state.follow.loading = false;
                    state.follow.isFollowing = true;
                    if (state.data) {
                        state.data.followers += 1;
                    }
                },
                rejected: (state, action) => {
                    state.follow.loading = false;
                    state.follow.error =
                        action.payload ?? 'Failed to follow user';
                },
            },
        ),
    }),
});

export const { clearUserSearch, getUserProfile, followUser } =
    userSearchSlice.actions;
export default userSearchSlice.reducer;
