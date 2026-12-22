import { beforeEach, describe, expect, it, vi } from 'vitest';

import { useAppSelector } from '@store';
import { render, screen } from '@testing-library/react';
import type { SearchState, UserProfile } from '@types';

import { UserInfo } from './UserInfo.container';

vi.mock('@store', () => ({
    useAppSelector: vi.fn(),
}));

vi.mock('@components', () => ({
    UserInfoBox: ({ user }: { user: UserProfile }) => (
        <div data-testid="user-info-box">
            <span>{user.username}</span>
            <span>{user.location}</span>
        </div>
    ),
}));

const mockUserProfile: UserProfile = {
    avatarUrl: 'https://githubusercontent.com',
    username: 'octocat',
    location: 'San Francisco',
    followers: 1200,
    following: 15,
    bio: 'GitHub mascot',
    githubUrl: 'https://github.com',
    blog: 'https://github.blog',
    email: 'octocat@github.com',
};

describe('UserInfo', () => {
    beforeEach(() => {
        vi.clearAllMocks();
    });

    it('renders loading state when loading is true', () => {
        const state: SearchState = {
            data: null,
            loading: true,
            error: null,
        };
        vi.mocked(useAppSelector).mockReturnValue(state);

        render(<UserInfo />);

        expect(screen.getByText('Loading...')).toBeInTheDocument();
        expect(screen.queryByTestId('user-info-box')).not.toBeInTheDocument();
    });

    it('renders error message when error exists', () => {
        const state: SearchState = {
            data: null,
            loading: false,
            error: 'User not found',
        };
        vi.mocked(useAppSelector).mockReturnValue(state);

        render(<UserInfo />);

        expect(screen.getByText('Error: User not found')).toBeInTheDocument();
        expect(screen.queryByTestId('user-info-box')).not.toBeInTheDocument();
    });

    it('renders nothing when data is null and not loading or errored', () => {
        const state: SearchState = {
            data: null,
            loading: false,
            error: null,
        };
        vi.mocked(useAppSelector).mockReturnValue(state);

        const { container } = render(<UserInfo />);

        expect(container).toBeEmptyDOMElement();
    });

    it('renders UserInfoBox with user profile data when data is present', () => {
        const state: SearchState = {
            data: mockUserProfile,
            loading: false,
            error: null,
        };
        vi.mocked(useAppSelector).mockReturnValue(state);

        render(<UserInfo />);

        expect(screen.getByTestId('user-info-box')).toBeInTheDocument();
        expect(screen.getByText('octocat')).toBeInTheDocument();
        expect(screen.getByText('San Francisco')).toBeInTheDocument();
    });
});
