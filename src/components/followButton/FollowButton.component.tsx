import { Button } from '@mui/material';

import type { FollowButtonProps } from './FollowButton.types';

export function FollowButton({
    isFollowing = false,
    loading = false,
    disabled,
    onClick,
    ...rest
}: FollowButtonProps) {
    return (
        <Button
            variant={isFollowing ? 'outlined' : 'contained'}
            disabled={isFollowing || loading || disabled}
            onClick={onClick}
            {...rest}
        >
            {loading ? 'Following...' : isFollowing ? 'Following' : 'Follow'}
        </Button>
    );
}
