import { Link as RouterLink } from 'react-router';

import { Avatar, Link, Paper, Typography } from '@mui/material';

import type { UserFollowerCardProps } from './UserFollowerCard.types';

export function UserFollowerCard({ follower }: UserFollowerCardProps) {
    return (
        <Paper
            variant="outlined"
            sx={{
                p: 2,
                borderRadius: 3,
                transition: 'border-color 0.2s ease',
                '&:hover': {
                    borderColor: 'primary.main',
                },
            }}
        >
            <Link
                component={RouterLink}
                to={follower.profileUrl}
                underline="none"
                color="inherit"
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    minWidth: 0,
                    '&:hover .follower-login': {
                        textDecoration: 'underline',
                    },
                }}
            >
                <Avatar
                    src={follower.avatar_url}
                    alt={follower.login}
                    sx={{ width: 48, height: 48 }}
                />
                <Typography
                    className="follower-login"
                    variant="subtitle1"
                    fontWeight={600}
                    noWrap
                >
                    {follower.login}
                </Typography>
            </Link>
        </Paper>
    );
}
