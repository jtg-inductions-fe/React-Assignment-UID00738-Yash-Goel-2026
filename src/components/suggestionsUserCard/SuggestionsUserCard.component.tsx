import { Link as RouterLink } from 'react-router';

import CloseIcon from '@mui/icons-material/Close';
import {
    Avatar,
    Box,
    IconButton,
    Link,
    Paper,
    Typography,
} from '@mui/material';

import { FollowButton } from '@components/followButton';

import type { SuggestionsUserCardProps } from './SuggestionsUserCard.types';

export function SuggestionsUserCard({
    user,
    canFollow,
    onFollow,
    onRemove,
}: SuggestionsUserCardProps) {
    return (
        <Paper
            variant="outlined"
            sx={{
                position: 'relative',
                px: 2,
                pt: 4,
                pb: 3,
                minHeight: 220,
                borderRadius: 3,
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
            }}
        >
            <IconButton
                size="small"
                aria-label={`Remove ${user.login}`}
                onClick={() => onRemove(user.login)}
                sx={{
                    position: 'absolute',
                    top: 6,
                    right: 6,
                }}
            >
                <CloseIcon fontSize="small" />
            </IconButton>

            <Link
                component={RouterLink}
                to={`/user-details/${encodeURIComponent(user.login)}`}
                underline="none"
                color="inherit"
                sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                    width: '100%',
                    minWidth: 0,
                    '&:hover .suggestion-login': {
                        textDecoration: 'underline',
                    },
                }}
            >
                <Avatar
                    src={user.avatar_url}
                    alt={user.login}
                    sx={{ width: 76, height: 76 }}
                />
                <Typography
                    className="suggestion-login"
                    variant="subtitle1"
                    fontWeight={600}
                    noWrap
                    sx={{ maxWidth: '100%', textAlign: 'center' }}
                >
                    {user.login}
                </Typography>
            </Link>
            <Box sx={{ width: '100%' }}>
                {canFollow && (
                    <FollowButton
                        fullWidth
                        size="small"
                        onClick={() => onFollow(user.login)}
                        sx={{ borderRadius: 2 }}
                    />
                )}
            </Box>
        </Paper>
    );
}
