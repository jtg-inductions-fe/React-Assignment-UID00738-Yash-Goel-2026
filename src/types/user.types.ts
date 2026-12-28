export interface UserProfile {
    avatarUrl: string;
    username: string | null;
    location: string | null;
    followers: number;
    following: number;
    bio: string | null;
    githubUrl: string;
    blog: string | null;
    email: string | null;
}

export interface GitHubUserSearchResponse {
    avatar_url: string;
    name: string;
    location: string;
    followers: number;
    following: number;
    bio: string;
    blog: string;
    email: string;
    html_url: string;
}

export interface SearchState {
    data: UserProfile | null;
    loading: boolean;
    error: string | null;
}

export interface UserState {
    myProfile: UserProfile | null;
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
