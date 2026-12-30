import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import {
    Alert,
    Box,
    CircularProgress,
    IconButton,
    Paper,
    Stack,
    Typography,
} from '@mui/material';

import type { UserFollowersProps } from './UserFollowers.types';
import { UserFollowerCard } from '../userFollowerCard';

export function UserFollowers({
    followers,
    loading,
    loadingMore,
    error,
    onBack,
}: UserFollowersProps) {
    return (
        <Paper
            variant="outlined"
            sx={{ p: 2.5, borderRadius: 3, maxWidth: 800, mx: 'auto' }}
        >
            <Stack
                direction="row"
                alignItems="center"
                spacing={1}
                sx={{ mb: 2 }}
            >
                <IconButton
                    size="small"
                    aria-label="Back to profile"
                    onClick={onBack}
                >
                    <ArrowBackIcon />
                </IconButton>
                <Typography variant="h6" fontWeight={700}>
                    Followers
                </Typography>
            </Stack>

            {loading ? (
                <Stack alignItems="center" sx={{ py: 4 }}>
                    <CircularProgress size={28} aria-label="Loading..." />
                </Stack>
            ) : error ? (
                <Alert severity="error">{error}</Alert>
            ) : followers.length === 0 ? (
                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ py: 3, textAlign: 'center' }}
                >
                    No followers found.
                </Typography>
            ) : (
                <>
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: {
                                xs: '1fr',
                                sm: 'repeat(2, 1fr)',
                            },
                            gap: 2,
                        }}
                    >
                        {followers.map((follower) => (
                            <UserFollowerCard
                                key={follower.id}
                                follower={follower}
                            />
                        ))}
                    </Box>

                    {loadingMore && (
                        <Box
                            sx={{
                                display: 'flex',
                                justifyContent: 'center',
                                py: 3,
                            }}
                        >
                            <CircularProgress
                                size={24}
                                aria-label="Loading more followers..."
                            />
                        </Box>
                    )}
                </>
            )}
        </Paper>
    );
}
