import { useSearchParams } from 'react-router';

import { Alert, Box, CircularProgress, Stack } from '@mui/material';

import { UserInfoBox } from '@components';
import {
    FOLLOWERS_TAB_VALUE,
    SuggestionBoxContainer,
    UserFollowersContainer,
} from '@containers';
import { followUser, useAppDispatch, useAppSelector } from '@store';

export function UserInfo() {
    const dispatch = useAppDispatch();
    const [searchParams, setSearchParams] = useSearchParams();

    const token = useAppSelector((state) => state.userAuth.token);
    const currentUser = useAppSelector((state) => state.userAuth.user);
    const { data, loading, error, follow } = useAppSelector(
        (state) => state.userSearch,
    );

    const canFollow =
        Boolean(currentUser && token) && currentUser?.login !== data?.login;

    const isFollowersTab = searchParams.get('tab') === FOLLOWERS_TAB_VALUE;

    const handleFollow = () => {
        if (data?.login && token) {
            void dispatch(followUser({ userId: data.login, token }));
        }
    };

    const handleShowFollowers = () => {
        setSearchParams({ tab: FOLLOWERS_TAB_VALUE });
    };

    const handleBackToProfile = () => {
        searchParams.delete('tab');
        setSearchParams(searchParams);
    };

    if (loading) {
        return <CircularProgress aria-label="Loading..." />;
    }

    if (error) {
        return <Box>Error: {error}</Box>;
    }

    if (!data) {
        return null;
    }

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
                    username={data.login}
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
                {follow.error && (
                    <Alert severity="error" sx={{ mb: 2 }}>
                        {follow.error}
                    </Alert>
                )}
                <UserInfoBox
                    user={data}
                    isAuthenticated={canFollow}
                    followClickHandler={handleFollow}
                    followLoading={follow.loading}
                    isFollowing={follow.isFollowing}
                    onFollowersClick={handleShowFollowers}
                />
            </Box>
            <Box sx={{ width: '100%' }}>
                <SuggestionBoxContainer />
            </Box>
        </Stack>
    );
}
