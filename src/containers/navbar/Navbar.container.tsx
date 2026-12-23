import { useEffect, useState } from 'react';
import { useMatch, useNavigate } from 'react-router';

import { AppBar, Box, Button, Toolbar } from '@mui/material';

import { SearchBox } from '@components';
import { AccountMenu } from '@containers/accountMenu';
import { searchUsers } from '@services/user.service';
import { getUserProfile, useAppDispatch, useAppSelector } from '@store';
import type { GitHubUserSummary } from '@types';

import { SEARCH_DEBOUNCE_MS, SEARCH_LIMIT } from './Navbar.constants';

export function Navbar() {
    const match = useMatch('/user-details/:id');
    const id = match?.params.id;
    const isUserDetailsRoute = Boolean(match);

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const { user, token } = useAppSelector((state) => state.userAuth);
    const isAuthenticated = Boolean(user && token);

    const [searchValue, setSearchValue] = useState(id || '');
    const [options, setOptions] = useState<GitHubUserSummary[]>([]);
    const [isSearching, setIsSearching] = useState(false);

    useEffect(() => {
        const trimmedId = id?.trim() || '';

        if (isUserDetailsRoute && trimmedId !== '') {
            setSearchValue(trimmedId);
            void dispatch(getUserProfile(trimmedId));
        } else {
            setSearchValue('');
        }
    }, [isUserDetailsRoute, id, dispatch]);

    // Debounced GitHub user search for autocomplete suggestions
    useEffect(() => {
        const trimmed = searchValue.trim();

        if (!trimmed) {
            setOptions([]);
            setIsSearching(false);
            return;
        }

        const controller = new AbortController();
        const timerId = setTimeout(() => {
            void (async () => {
                setIsSearching(true);
                try {
                    const results = await searchUsers(
                        trimmed,
                        SEARCH_LIMIT,
                        controller.signal,
                    );
                    setOptions(results);
                } catch {
                    if (!controller.signal.aborted) {
                        setOptions([]);
                    }
                } finally {
                    if (!controller.signal.aborted) {
                        setIsSearching(false);
                    }
                }
            })();
        }, SEARCH_DEBOUNCE_MS);

        return () => {
            clearTimeout(timerId);
            controller.abort();
        };
    }, [searchValue]);

    const submitUserSearch = (rawId: string) => {
        const trimmed = rawId.trim();

        if (!trimmed) {
            void navigate('/my-profile');
            return;
        }

        const currentId = id?.trim() || '';

        if (isUserDetailsRoute && trimmed === currentId) {
            void dispatch(getUserProfile(trimmed));
        } else {
            void navigate(`/user-details/${encodeURIComponent(trimmed)}`);
        }
    };

    const handleSelectUser = (
        _: React.SyntheticEvent,
        selected: string | GitHubUserSummary | null,
    ) => {
        if (selected && typeof selected !== 'string') {
            submitUserSearch(selected.login);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Enter') {
            submitUserSearch(searchValue);
        }
    };

    const handleLoginClick = () => {
        void navigate('/login');
    };

    return (
        <AppBar position="sticky" color="default">
            <Toolbar
                component="nav"
                aria-label="Primary"
                sx={{ gap: 2, justifyContent: 'space-between' }}
            >
                <Box onKeyDown={handleKeyDown} sx={{ flex: 1, maxWidth: 420 }}>
                    <SearchBox
                        inputValue={searchValue}
                        onInputChange={(_, newValue) =>
                            setSearchValue(newValue)
                        }
                        onChange={handleSelectUser}
                        placeholder="Search User"
                        options={options}
                        loading={isSearching}
                    />
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    {isAuthenticated ? (
                        <AccountMenu />
                    ) : (
                        <Button variant="outlined" onClick={handleLoginClick}>
                            Login
                        </Button>
                    )}
                </Box>
            </Toolbar>
        </AppBar>
    );
}
