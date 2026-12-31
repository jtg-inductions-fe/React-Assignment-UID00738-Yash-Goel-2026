import type { UserFollowerItem } from '../userFollowerCard';

export interface UserFollowersProps {
    followers: UserFollowerItem[];
    loading: boolean;
    loadingMore: boolean;
    error: string | null;
    onBack: () => void;
}
