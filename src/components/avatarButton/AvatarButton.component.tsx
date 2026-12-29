import { Avatar, IconButton } from '@mui/material';

import { AvatarButtonProps } from './AvatarButton.types';

export function AvatarButton({ src, alt, onClick, isOpen }: AvatarButtonProps) {
    return (
        <IconButton
            onClick={onClick}
            color="inherit"
            aria-label="account menu"
            aria-controls={isOpen ? 'account-menu' : undefined}
            aria-haspopup="true"
            aria-expanded={isOpen ? 'true' : undefined}
        >
            <Avatar src={src} alt={alt} sx={{ width: 32, height: 32 }} />
        </IconButton>
    );
}
