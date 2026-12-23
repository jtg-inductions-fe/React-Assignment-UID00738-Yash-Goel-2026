export interface UserProfile {
    avatar_url: string;
    name: string;
    login: string;
    location: string;
    followers: number;
    following: number;
    bio: string;
    html_url: string;
    blog: string;
    email: string;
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

export interface SearchState {
    data: UserProfile | null;
    loading: boolean;
    error: string | null;
}

export interface UserState {
    myProfile: AuthenticatedUserProfile | null;
    search: SearchState | null;
}
