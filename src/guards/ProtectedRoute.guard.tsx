import { Navigate, Outlet } from 'react-router';

import { useAppSelector } from '@store';
import { AuthState } from '@types';

export const ProtectedRoute = () => {
    const auth: AuthState = useAppSelector((state) => state.userAuth);

    const isAuthenticated = Boolean(auth.user && auth.token);

    if (auth.status === 'loading') {
        return <div>Loading...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
};
