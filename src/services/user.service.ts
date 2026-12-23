   
import { GITHUB_AUTH_API_BASE, GITHUB_SEARCH_API_BASE, GITHUB_SEARCH_USERS_API } from '@constants';
import type {
    AuthenticatedUserProfile,
    GitHubUserSearchResponse,
    UserProfile,
    GitHubUsersSearchApiResponse,
    GitHubUserSummary,
} from '@types';

export async function fetchUserById(
    userId: string,
    signal?: AbortSignal,
): Promise<UserProfile> {
    let response: Response;

    try {
        response = await fetch(
            `${GITHUB_SEARCH_API_BASE}/${encodeURIComponent(userId.trim())}`,
            { signal },
        );
    } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
            throw error;
        }
        throw new Error(
            'Unable to reach GitHub. Please check your internet connection.',
        );
    }

    if (!response.ok) {
        if (response.status === 404) {
            throw new Error(`User with ID "${userId}" not found.`);
        }
        if (response.status === 403) {
            throw new Error(
                'GitHub API rate limit exceeded. Please try again later.',
            );
        }
        throw new Error(`Failed to fetch user (Status: ${response.status}).`);
    }

    const data = (await response.json()) as GitHubUserSearchResponse;

    return data;
}

export async function Login(
    token: string,
    signal?: AbortSignal,
): Promise<AuthenticatedUserProfile> {
    let response: Response;

    try {
        response = await fetch(`${GITHUB_AUTH_API_BASE}`, {
            signal,
            headers: {
                Authorization: `Bearer ${token.trim()}`,
                Accept: 'application/vnd.github+json',
            },
        });
    } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') {
            throw error;
        }
        throw new Error(
            'Unable to reach GitHub. Please check your internet connection.',
        );
    }

    if (!response.ok) {
        if (response.status === 401) {
            throw new Error('Invalid or expired GitHub personal access token.');
        }

        if (response.status === 403) {
            const isRateLimit =
                response.headers.get('x-ratelimit-remaining') === '0';
            if (isRateLimit) {
                throw new Error(
                    'GitHub API rate limit exceeded. Please wait a bit and try again.',
                );
            }
            throw new Error(
                'Access denied. Ensure your token has the required permissions.',
            );
        }

        if (response.status === 404) {
            throw new Error('GitHub user not found.');
        }

        if (response.status >= 500) {
            throw new Error(
                'GitHub is temporarily unavailable. Please try again later.',
            );
        }

        throw new Error(`Login failed (Status: ${response.status}).`);
    }

    const data = (await response.json()) as AuthenticatedUserProfile;
    return data;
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
