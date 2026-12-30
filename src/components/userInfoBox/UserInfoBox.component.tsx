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

import { FollowButton } from '@components/followButton';

import {
    FALLBACK_BIO,
    FALLBACK_BLOG,
    FALLBACK_EMAIL,
    FALLBACK_LOCATION,
    FALLBACK_NAME,
} from './UserInfoBox.constants';
import { UserInfoBoxProps } from './UserInfoBox.types';

export function UserInfoBox({
    user,
    isAuthenticated = false,
    followClickHandler,
    followLoading = false,
    isFollowing = false,
    onFollowersClick,
}: UserInfoBoxProps) {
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
                        alt={user.name || FALLBACK_NAME}
                        src={user.avatar_url}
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
                        {/* Username and follow button*/}
                        <Stack
                            direction={'row'}
                            sx={{
                                justifyContent: 'space-between',
                                alignItems: 'center',
                            }}
                        >
                            <Typography variant="h4" fontWeight={700}>
                                {user.name || FALLBACK_NAME}
                            </Typography>
                            {isAuthenticated && (
                                <FollowButton
                                    isFollowing={isFollowing}
                                    loading={followLoading}
                                    onClick={followClickHandler}
                                />
                            )}
                        </Stack>

                        {/* Bio */}
                        <Typography variant="body1" color="text.secondary">
                            {user.bio || FALLBACK_BIO}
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
                                <Link
                                    component="button"
                                    type="button"
                                    variant="body2"
                                    underline="hover"
                                    color="inherit"
                                    onClick={onFollowersClick}
                                    sx={{ verticalAlign: 'baseline' }}
                                >
                                    <strong>
                                        {user.followers.toLocaleString()}
                                    </strong>{' '}
                                    followers
                                </Link>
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
                                {user.location || FALLBACK_LOCATION}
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
                                {user.blog && user.blog !== FALLBACK_BLOG ? (
                                    <Link
                                        href={user.blog}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        variant="body2"
                                        underline="hover"
                                    >
                                        {user.blog}
                                    </Link>
                                ) : (
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        {FALLBACK_BLOG}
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
                                {user.email && user.email !== FALLBACK_EMAIL ? (
                                    <Link
                                        href={`mailto:${user.email}`}
                                        variant="body2"
                                        underline="hover"
                                    >
                                        {user.email}
                                    </Link>
                                ) : (
                                    <Typography
                                        variant="body2"
                                        color="text.secondary"
                                    >
                                        {FALLBACK_EMAIL}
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
