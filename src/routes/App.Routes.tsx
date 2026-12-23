import { Navigate, Route, Routes } from 'react-router';

import { ProtectedRoute, PublicRoute } from '@guards';
import { AppLayout } from '@layouts';
import { LoginPage, Logout, UserDetails, UserProfile } from '@pages';

export const AppRoutes = () => (
    <Routes>
        <Route element={<AppLayout />}>
            <Route path="" />
            <Route element={<PublicRoute />}>
                <Route path="login" element={<LoginPage />} />
            </Route>
            <Route path="user-details">
                <Route index element={<Navigate to="/my-profile" replace />} />
                <Route path=":id" element={<UserDetails />} />
            </Route>
            <Route element={<ProtectedRoute />}>
                <Route path="my-profile" element={<UserProfile />} />
            </Route>
            <Route path="logout" element={<Logout />} />
        </Route>
    </Routes>
);
