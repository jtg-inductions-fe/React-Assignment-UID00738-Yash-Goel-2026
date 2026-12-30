import type { ButtonProps } from '@mui/material';

export interface FollowButtonProps
    extends Omit<ButtonProps, 'onClick' | 'children'> {
    isFollowing?: boolean;
    loading?: boolean;
    onClick?: () => void;
}
