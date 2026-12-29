export interface UserProfile {
    avatar_url: string;
    name: string | null;
    login: string;
    location: string | null;
    followers: number;
    following: number;
    bio: string | null;
    html_url: string;
    blog: string | null;
    email: string | null;
}

export interface AuthenticatedUserProfile {
    id: number;
    login: string;
    avatar_url: string;
    html_url: string;
    type: string;

    name: string | null;
    company: string | null;
    location: string | null;
    followers: number;
    following: number;
    bio: string | null;
    blog: string | null;
    email: string | null;
    public_repos: number;
    public_gists: number;
    created_at: string;
}

export interface GitHubUserSearchResponse {
    avatar_url: string;
    login: string;
    name: string;
    location: string;
    followers: number;
    following: number;
    bio: string;
    blog: string;
    email: string;
    html_url: string;
}

export interface FollowState {
    loading: boolean;
    error: string | null;
    isFollowing: boolean;
}

export interface SearchState {
    data: UserProfile | null;
    loading: boolean;
    error: string | null;
    follow: FollowState;
}

export interface UserState {
    myProfile: AuthenticatedUserProfile | null;
    search: SearchState | null;
}

export interface GitHubUserSummary {
    id: number;
    login: string;
    avatar_url: string;
}

export interface GitHubUsersSearchApiResponse {
    total_count: number;
    incomplete_results: boolean;
    items: GitHubUserSummary[];
}
