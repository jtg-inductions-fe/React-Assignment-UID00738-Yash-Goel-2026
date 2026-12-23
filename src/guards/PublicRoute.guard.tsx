import { Navigate, Outlet } from 'react-router';

import { useAppSelector } from '@store';
import { AuthState } from '@types';

export const PublicRoute = () => {
    const auth: AuthState = useAppSelector((state) => state.userAuth);

    const isAuthenticated = Boolean(auth.user && auth.token);

    if (isAuthenticated) {
        return <Navigate to="/my-profile" replace />;
    }

    return <Outlet />;
};
