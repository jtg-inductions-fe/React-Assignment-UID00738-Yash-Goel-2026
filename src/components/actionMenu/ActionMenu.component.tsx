import { Menu, MenuItem } from '@mui/material';

import { ActionMenuProps } from './ActionMenu.types';

export function ActionMenu({
    id,
    anchorEl,
    open,
    onClose,
    ariaLabel,
    items,
}: ActionMenuProps) {
    const handleItemClick = (onClick: () => void) => {
        onClose();
        onClick();
    };

    return (
        <Menu
            id={id}
            anchorEl={anchorEl}
            open={open}
            onClose={onClose}
            MenuListProps={{
                'aria-label': ariaLabel,
            }}
        >
            {items.map((item) => (
                <MenuItem
                    key={item.id}
                    disabled={item.disabled}
                    onClick={() => handleItemClick(item.onClick)}
                >
                    {item.label}
                </MenuItem>
            ))}
        </Menu>
    );
}
