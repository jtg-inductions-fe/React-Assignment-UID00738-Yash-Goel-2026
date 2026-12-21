export interface UserProfile {
    avatarUrl: string;
    username: string;
    location: string;
    followers: number;
    following: number;
    bio: string;
    githubUrl: string;
    blog: string;
    email: string;
}

export interface GitHubUserSearchResponse {
    avatarUrl: string;
    username: string;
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
