import { useSearchParams } from 'react-router';

import { Box, Stack } from '@mui/material';

import { UserInfoBox } from '@components';
import {
    FOLLOWERS_TAB_VALUE,
    SuggestionBoxContainer,
    UserFollowersContainer,
} from '@containers';
import { useAppSelector } from '@store';
import type { AuthenticatedUserProfile } from '@types';

export function Profile() {
    const [searchParams, setSearchParams] = useSearchParams();
    const user: AuthenticatedUserProfile | null = useAppSelector(
        (state) => state.userAuth.user,
    );

    if (!user) {
        return null;
    }

    const isFollowersTab = searchParams.get('tab') === FOLLOWERS_TAB_VALUE;

    const handleShowFollowers = () => {
        setSearchParams({ tab: FOLLOWERS_TAB_VALUE });
    };

    const handleBackToProfile = () => {
        searchParams.delete('tab');
        setSearchParams(searchParams);
    };

    if (isFollowersTab) {
        return (
            <Box
                sx={{
                    maxWidth: 800,
                    mx: 'auto',
                    px: 2,
                    pt: 5,
                    pb: 4,
                    width: '100%',
                }}
            >
                <UserFollowersContainer
                    username={user.login}
                    onBack={handleBackToProfile}
                />
            </Box>
        );
    }

    return (
        <Stack
            spacing={10}
            sx={{
                maxWidth: 800,
                mx: 'auto',
                px: 2,
                pt: 5,
                pb: 4,
                width: '100%',
            }}
        >
            <Box sx={{ width: '100%' }}>
                <UserInfoBox
                    user={user}
                    onFollowersClick={handleShowFollowers}
                />
            </Box>
            <Box sx={{ width: '100%' }}>
                <SuggestionBoxContainer />
            </Box>
        </Stack>
    );
}
