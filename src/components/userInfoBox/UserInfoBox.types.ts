import type { AuthenticatedUserProfile, UserProfile } from '@types';

export interface UserInfoBoxProps {
    user: UserProfile | AuthenticatedUserProfile;
    isAuthenticated?: boolean;
    followClickHandler?: () => void;
    followLoading?: boolean;
    isFollowing?: boolean;
    onFollowersClick?: () => void;
}
