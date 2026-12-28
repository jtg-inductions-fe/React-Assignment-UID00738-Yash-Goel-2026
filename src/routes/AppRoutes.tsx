import { Route, Routes } from 'react-router';

import { AppLayout } from '@layouts';

export const AppRoutes = () => (
    <Routes>
        <Route element={<AppLayout />}>
            <Route path="" />
        </Route>
    </Routes>
);
