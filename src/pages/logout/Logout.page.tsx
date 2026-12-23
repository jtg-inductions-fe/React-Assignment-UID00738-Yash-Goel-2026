import { useEffect } from 'react';
import { useNavigate } from 'react-router';

import { logout, useAppDispatch } from '@store';

export function Logout() {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    dispatch(logout());
    useEffect(() => {
        void navigate('/login', { replace: true });
    }, [navigate]);

    return <></>;
}
