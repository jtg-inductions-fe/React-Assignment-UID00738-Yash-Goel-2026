import { Outlet } from 'react-router';

export const AppLayout = () => (
    <>
        <div>This is my app layout, here i will put the nav</div>
        <Outlet />
    </>
);
