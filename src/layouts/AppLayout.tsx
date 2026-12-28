import { Outlet } from 'react-router';

import { Box } from '@mui/material';

export const AppLayout = () => (
    <>
        <Box>This is my app layout, here i will put the nav</Box>
        <Outlet />
    </>
);
