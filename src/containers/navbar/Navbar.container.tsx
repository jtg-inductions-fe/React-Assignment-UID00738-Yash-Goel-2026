import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import { AppBar, Box, Toolbar } from '@mui/material';

import { SearchBox } from '@components';
import { AccountMenu } from '@containers/accountMenu';
import { getUserProfile, useAppDispatch } from '@store';

export function Navbar() {
    const { id } = useParams();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const [searchValue, setSearchValue] = useState(id || '');

    useEffect(() => {
        const trimmedId = id?.trim() || '';

        if (trimmedId !== '') {
            setSearchValue(trimmedId);
            void dispatch(getUserProfile(trimmedId));
        } else {
            setSearchValue('');
            void navigate('/my-profile');
        }
    }, [id, dispatch, navigate]);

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
