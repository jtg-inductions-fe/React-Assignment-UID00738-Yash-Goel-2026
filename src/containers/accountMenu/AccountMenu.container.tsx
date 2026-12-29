import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router';

import { ActionMenu, type ActionMenuItem, AvatarButton } from '@components';
import { useAppSelector } from '@store';

import AccountMenuConfig from './AccountMenu.config.json';

export function AccountMenu() {
    const navigate = useNavigate();
    const user = useAppSelector((state) => state.userAuth.user);

    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const menuItems = useMemo<ActionMenuItem[]>(
        () =>
            AccountMenuConfig.map((item) => ({
                id: item.id,
                label: item.label,
                onClick: () => void navigate(item.path),
            })),
        [navigate],
    );

    return (
        <>
            <AvatarButton
                src={user?.avatar_url ?? ''}
                alt={user?.name ?? user?.login ?? 'User Avatar'}
                onClick={handleClick}
                isOpen={open}
            />
            <ActionMenu
                id="account-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                ariaLabel="account menu"
                items={menuItems}
            />
        </>
    );
}
