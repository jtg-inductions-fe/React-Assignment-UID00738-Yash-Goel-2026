import { Route, Routes } from 'react-router';

import { AppLayout } from '@layouts';
import { UserDetails } from '@pages';

export const AppRoutes = () => (
    <Routes>
        <Route element={<AppLayout />}>
            <Route path="" />
            <Route path="user-details">
                <Route path=":id" element={<UserDetails />} />
            </Route>

            <Route path="my-profile" element={<p> My Profile </p>} />
        </Route>
    </Routes>
);
