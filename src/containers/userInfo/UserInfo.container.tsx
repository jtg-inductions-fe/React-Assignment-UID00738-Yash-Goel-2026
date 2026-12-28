import { Box, CircularProgress } from '@mui/material';

import { UserInfoBox } from '@components';
import { useAppSelector } from '@store';

export function UserInfo() {
    const { data, loading, error } = useAppSelector(
        (state) => state.userSearch,
    );

    if (loading) {
        return <CircularProgress aria-label="Loading..." />;
    }

    if (error) {
        return <Box>Error: {error}</Box>;
    }

    if (!data) {
        return null;
    }

    return <UserInfoBox user={data} />;
}
