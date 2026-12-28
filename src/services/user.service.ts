import { GITHUB_API_BASE, GITHUB_SEARCH_USERS_API } from '@constants';
import type {
    GitHubUserSearchResponse,
    GitHubUsersSearchApiResponse,
    GitHubUserSummary,
    UserProfile,
} from '@types';

export async function fetchUserById(
    userId: string,
    signal?: AbortSignal,
): Promise<UserProfile> {
    const response = await fetch(
        `${GITHUB_API_BASE}/${encodeURIComponent(userId.trim())}`,
        { signal },
    );

    if (!response.ok) {
        if (response.status === 404) {
            throw new Error(`User with ID "${userId}" not found.`);
        }
        throw new Error(`Failed to fetch user (Status: ${response.status}).`);
    }

    const data: GitHubUserSearchResponse =
        (await response.json()) as GitHubUserSearchResponse;

    return {
        avatarUrl: data.avatar_url,
        username: data.name || null,
        location: data.location || null,
        followers: data.followers,
        following: data.following,
        bio: data.bio || null,
        githubUrl: data.html_url,
        blog: data.blog || null,
        email: data.email || null,
    };
}

export async function searchUsers(
    query: string,
    limit = 5,
    signal?: AbortSignal,
): Promise<GitHubUserSummary[]> {
    const trimmed = query.trim();
    if (!trimmed) return [];

    const url = `${GITHUB_SEARCH_USERS_API}?q=${encodeURIComponent(trimmed)}&per_page=${limit}`;
    const response = await fetch(url, { signal });

    if (!response.ok) {
        throw new Error(`Failed to search users (Status: ${response.status}).`);
    }

    const data = (await response.json()) as GitHubUsersSearchApiResponse;
    return data.items;
}
