import { Outlet } from 'react-router';

import { Box, Stack } from '@mui/material';

import { Navbar } from '@containers';

export function AppLayout() {
    return (
        <Stack sx={{ minHeight: '100vh' }}>
            <Navbar />

            <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
                <Outlet />
            </Box>
        </Stack>
    );
}
