import { Alert, Box, CircularProgress, Stack } from '@mui/material';

import { UserInfoBox } from '@components';
import { SuggestionBoxContainer } from '@containers';
import { followUser, useAppDispatch, useAppSelector } from '@store';

export function UserInfo() {
    const dispatch = useAppDispatch();
    const token = useAppSelector((state) => state.userAuth.token);
    const currentUser = useAppSelector((state) => state.userAuth.user);
    const { data, loading, error, follow } = useAppSelector(
        (state) => state.userSearch,
    );

    const canFollow =
        Boolean(currentUser && token) && currentUser?.login !== data?.login;

    const handleFollow = () => {
        if (data?.login && token) {
            void dispatch(followUser({ userId: data.login, token }));
        }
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
                />
            </Box>
            <Box sx={{ width: '100%' }}>
                <SuggestionBoxContainer />
            </Box>
        </Stack>
    );
}
