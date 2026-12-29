import { Alert, Box, CircularProgress } from '@mui/material';

import { UserInfoBox } from '@components';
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
        <Box>
            {follow.error && (
                <Alert
                    severity="error"
                    sx={{ mb: 2, maxWidth: 800, mx: 'auto' }}
                >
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
    );
}
