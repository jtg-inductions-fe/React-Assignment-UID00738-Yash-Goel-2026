import { configureStore } from '@reduxjs/toolkit';

import UserSearchReducer from './userSearchSlice/userSearch.slice';

export const store = configureStore({
    reducer: {
        userSearch: UserSearchReducer,
    },
});
