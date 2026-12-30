import { Box, Stack } from '@mui/material';

import { UserInfoBox } from '@components';
import { SuggestionBoxContainer } from '@containers';
import { useAppSelector } from '@store';
import type { AuthenticatedUserProfile } from '@types';

export function Profile() {
    const user: AuthenticatedUserProfile | null = useAppSelector(
        (state) => state.userAuth.user,
    );

    if (!user) {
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
                <UserInfoBox user={user} />
            </Box>
            <Box sx={{ width: '100%' }}>
                <SuggestionBoxContainer />
            </Box>
        </Stack>
    );
}
