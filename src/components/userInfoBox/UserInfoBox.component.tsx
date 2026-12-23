import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import GitHubIcon from '@mui/icons-material/GitHub';
import LanguageIcon from '@mui/icons-material/Language';
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PeopleOutlineIcon from '@mui/icons-material/PeopleOutline';
import {
    Avatar,
    Box,
    Grid,
    Link,
    Paper,
    Stack,
    Typography,
} from '@mui/material';

import { AuthenticatedUserProfile, UserProfile } from '@types';

interface UserInfoBoxProps {
    user: UserProfile | AuthenticatedUserProfile;
}

export function UserInfoBox({ user }: UserInfoBoxProps) {
    // Ensure blog URL has a protocol so it doesn't resolve as a relative path
    const formattedBlogUrl = user.blog
        ? user.blog.startsWith('http://') || user.blog.startsWith('https://')
            ? user.blog
            : `https://${user.blog}`
        : null;

    return (
        <Paper
            elevation={2}
            sx={{
                p: { xs: 2.5, sm: 4 },
                borderRadius: 3,
                maxWidth: 800,
                mx: 'auto',
            }}
        >
            <Grid container spacing={4} alignItems="center">
                {/* Left Half: User Avatar */}
                <Grid
                    item
                    xs={12}
                    sm={4}
                    sx={{
                        display: 'flex',
                        justifyContent: 'center',
                    }}
                >
                    <Avatar
                        src={user.avatar_url}
                        alt={user.name || user.login || 'User avatar'}
                        sx={{
                            width: { xs: 120, sm: 160 },
                            height: { xs: 120, sm: 160 },
                            border: '3px solid',
                            borderColor: 'divider',
                        }}
                    />
                </Grid>

                {/* Right Half: User Details */}
                <Grid item xs={12} sm={8}>
                    <Stack spacing={1.5}>
                        {/* Name & Handle */}
                        <Box>
                            <Typography variant="h4" fontWeight={700}>
                                {user.name || user.login || 'No name specified'}
                            </Typography>
                            {user.login && (
                                <Typography
                                    variant="subtitle1"
                                    color="text.secondary"
                                >
                                    @{user.login}
                                </Typography>
                            )}
                        </Box>

                        {/* Bio */}
                        <Typography variant="body1" color="text.secondary">
                            {user.bio || 'No bio provided'}
                        </Typography>

                        {/* Following / Followers */}
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                            }}
                        >
                            <PeopleOutlineIcon
                                fontSize="small"
                                color="action"
                            />
                            <Typography variant="body2">
                                <strong>
                                    {user.followers.toLocaleString()}
                                </strong>{' '}
                                followers
                                {' · '}
                                <strong>
                                    {user.following.toLocaleString()}
                                </strong>{' '}
                                following
                            </Typography>
                        </Box>

                        {/* Location */}
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 1,
                            }}
                        >
                            <LocationOnOutlinedIcon
                                fontSize="small"
                                color="action"
                            />
                            <Typography variant="body2">
                                {user.location || 'No location specified'}
                            </Typography>
                        </Box>

                        {/* Links & Email */}
                        <Stack spacing={0.75} sx={{ pt: 0.5 }}>
                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1,
                                }}
                            >
                                <GitHubIcon fontSize="small" color="action" />
                                <Link
                                    href={user.html_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    variant="body2"
                                    underline="hover"
                                    sx={{ wordBreak: 'break-all' }}
                                >
                                    {user.html_url}
                                </Link>
                            </Box>

                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1,
                                }}
                            >
                                <LanguageIcon fontSize="small" color="action" />
                                {formattedBlogUrl ? (
                                    <Link
                                        href={formattedBlogUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        variant="body2"
                                        underline="hover"
                                        sx={{ wordBreak: 'break-all' }}
                                    >
                                        {user.blog}
                                    </Link>
                                ) : (
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        No blog provided
                                    </Typography>
                                )}
                            </Box>

                            <Box
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 1,
                                }}
                            >
                                <EmailOutlinedIcon
                                    fontSize="small"
                                    color="action"
                                />
                                {user.email ? (
                                    <Link
                                        href={`mailto:${user.email}`}
                                        variant="body2"
                                        underline="hover"
                                        sx={{ wordBreak: 'break-all' }}
                                    >
                                        {user.email}
                                    </Link>
                                ) : (
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        No email provided
                                    </Typography>
                                )}
                            </Box>
                        </Stack>
                    </Stack>
                </Grid>
            </Grid>
        </Paper>
    );
}
