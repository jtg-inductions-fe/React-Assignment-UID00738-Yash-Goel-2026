export interface UserFollowerItem {
    id: number;
    login: string;
    avatar_url: string;
    profileUrl: string;
}

export interface UserFollowerCardProps {
    follower: UserFollowerItem;
}
