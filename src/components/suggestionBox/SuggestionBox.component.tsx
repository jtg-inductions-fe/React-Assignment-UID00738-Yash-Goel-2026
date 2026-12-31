import RefreshIcon from '@mui/icons-material/Refresh';
import {
    Alert,
    Box,
    CircularProgress,
    IconButton,
    Paper,
    Stack,
    Typography,
} from '@mui/material';

import type { SuggestionBoxProps } from './SuggestionBox.types';
import { SuggestionsUserCard } from '../suggestionsUserCard';

export function SuggestionBox({
    data,
    loading,
    error,
    followError,
    replaceError,
    canFollow,
    onRefresh,
    onFollow,
    onRemove,
}: SuggestionBoxProps) {
    return (
        <Paper
            variant="outlined"
            sx={{ p: 2.5, borderRadius: 3, maxWidth: 800, mx: 'auto' }}
        >
            <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                sx={{ mb: 2 }}
            >
                <Typography variant="h6" fontWeight={700}>
                    Suggestions
                </Typography>
                <IconButton
                    size="small"
                    aria-label="Refresh suggestions"
                    disabled={loading}
                    onClick={onRefresh}
                >
                    <RefreshIcon />
                </IconButton>
            </Stack>

            {followError && (
                <Alert severity="error" sx={{ mb: 2 }}>
                    {followError}
                </Alert>
            )}

            {replaceError && (
                <Alert severity="warning" sx={{ mb: 2 }}>
                    {replaceError}
                </Alert>
            )}

            {loading ? (
                <Stack alignItems="center" sx={{ py: 4 }}>
                    <CircularProgress size={28} aria-label="Loading..." />
                </Stack>
            ) : error ? (
                <Alert severity="error">{error}</Alert>
            ) : (
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                            xs: '1fr',
                            sm: 'repeat(3, 1fr)',
                        },
                        gap: 3,
                    }}
                >
                    {data.map((user) => (
                        <SuggestionsUserCard
                            key={user.id}
                            user={user}
                            canFollow={canFollow}
                            onFollow={onFollow}
                            onRemove={onRemove}
                        />
                    ))}
                </Box>
            )}
        </Paper>
    );
}
