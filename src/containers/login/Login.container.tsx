import { type FormEvent, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';

import { LoginForm } from '@components';
import { clearAuthError, login, useAppDispatch, useAppSelector } from '@store';

interface LoginFormErrors {
    username: string;
    token: string;
}

export const LoginFormContainer = () => {
    const [username, setUsername] = useState('');
    const [token, setToken] = useState('');
    const [formErrors, setFormErrors] = useState<LoginFormErrors>({
        username: '',
        token: '',
    });

    const abortRef = useRef<(() => void) | null>(null);
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const status = useAppSelector((state) => state.userAuth.status);
    const error = useAppSelector((state) => state.userAuth.error);
    const user = useAppSelector((state) => state.userAuth.user);

    const isLoading = status === 'loading';

    const validateForm = (): boolean => {
        const errors: LoginFormErrors = { username: '', token: '' };
        const trimmedUsername = username.trim();
        const trimmedToken = token.trim();

        if (!trimmedUsername) {
            errors.username = 'Username is required.';
        } else if (trimmedUsername.length < 3) {
            errors.username = 'Username must be at least 3 characters.';
        }

        if (!trimmedToken) {
            errors.token = 'Personal access token is required.';
        }

        setFormErrors(errors);
        return !errors.username && !errors.token;
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!validateForm()) return;

        abortRef.current?.();
        dispatch(clearAuthError());

        const request = dispatch(
            login({ username: username.trim(), token: token.trim() }),
        );

        abortRef.current = () => {
            request.abort();
        };
    };

    const handleUsernameChange = (value: string) => {
        setUsername(value);
        setFormErrors((prev) => ({ ...prev, username: '' }));
        if (error) dispatch(clearAuthError());
    };

    const handleTokenChange = (value: string) => {
        setToken(value);
        setFormErrors((prev) => ({ ...prev, token: '' }));
        if (error) dispatch(clearAuthError());
    };

    useEffect(() => {
        if (user) {
            void navigate('/my-profile', { replace: true });
        }
    }, [user, navigate]);

    useEffect(
        () => () => {
            abortRef.current?.();
            dispatch(clearAuthError());
        },
        [dispatch],
    );

    return (
        <LoginForm
            username={username}
            token={token}
            formErrors={formErrors}
            isLoading={isLoading}
            error={error}
            onUsernameChange={handleUsernameChange}
            onTokenChange={handleTokenChange}
            onSubmit={handleSubmit}
        />
    );
};
