import { GITHUB_API_BASE } from '@constants';
import type { GitHubUserSearchResponse, UserProfile } from '@types';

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
        username: data.name || 'No name specified',
        location: data.location || 'Not specified',
        followers: data.followers,
        following: data.following,
        bio: data.bio || 'No bio available.',
        githubUrl: data.html_url,
        blog: data.blog || 'No blogs available',
        email: data.email || 'No email provided',
    };
}
