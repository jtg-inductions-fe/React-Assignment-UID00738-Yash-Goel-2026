import type { Action, ThunkAction } from '@reduxjs/toolkit';

import type { RootState, setupStore } from './store';

export type { RootState };
export type AppStore = ReturnType<typeof setupStore>;
export type AppDispatch = AppStore['dispatch'];
export type AppThunk<ThunkReturnType = void> = ThunkAction<
    ThunkReturnType,
    RootState,
    unknown,
    Action
>;
