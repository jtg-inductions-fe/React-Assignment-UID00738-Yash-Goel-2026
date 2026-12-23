import { useEffect, useState } from 'react';
import { useMatch, useNavigate } from 'react-router';

import { AppBar, Box, Toolbar } from '@mui/material';

import { SearchBox } from '@components';
import { AccountMenu } from '@containers/accountMenu';
import { getUserProfile, useAppDispatch } from '@store';

export function Navbar() {
    const match = useMatch('/user-details/:id');
    const id = match?.params.id;

    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const [searchValue, setSearchValue] = useState(id || '');

    useEffect(() => {
        const trimmedId = id?.trim() || '';

        if (match && trimmedId !== '') {
            setSearchValue(trimmedId);
            void dispatch(getUserProfile(trimmedId));
        } else {
            setSearchValue('');
        }
    }, [match, id, dispatch]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Enter') {
            const trimmedSearch = searchValue.trim();

            if (trimmedSearch !== '') {
                void navigate(
                    `/user-details/${encodeURIComponent(trimmedSearch)}`,
                );
            } else {
                void navigate('/my-profile');
            }
        }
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
                        value={searchValue}
                        onChange={setSearchValue}
                        placeholder="Search User"
                    />
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AccountMenu />
                </Box>
            </Toolbar>
        </AppBar>
    );
}
