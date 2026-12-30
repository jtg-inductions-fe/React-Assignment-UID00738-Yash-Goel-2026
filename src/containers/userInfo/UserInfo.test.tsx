import { MemoryRouter } from 'react-router';

import type { ReactElement } from 'react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { followUser, useAppDispatch, useAppSelector } from '@store';
import { fireEvent, render, screen } from '@testing-library/react';
import type { SearchState, UserProfile } from '@types';

import { UserInfo } from './UserInfo.container';

vi.mock('@store', () => ({
    useAppSelector: vi.fn(),
    useAppDispatch: vi.fn(),
    followUser: vi.fn((payload: { userId: string; token: string }) => ({
        type: 'userSearch/followUser',
        payload,
    })),
}));

vi.mock('@components', () => ({
    UserInfoBox: ({
        user,
        isAuthenticated,
        followClickHandler,
        followLoading,
        isFollowing,
    }: {
        user: UserProfile;
        isAuthenticated?: boolean;
        followClickHandler?: () => void;
        followLoading?: boolean;
        isFollowing?: boolean;
    }) => (
        <div data-testid="user-info-box">
            <span>{user.name ?? user.login}</span>
            <span>{user.location}</span>
            {isAuthenticated && (
                <button
                    disabled={isFollowing || followLoading}
                    onClick={followClickHandler}
                >
                    {followLoading
                        ? 'FOLLOWING...'
                        : isFollowing
                          ? 'FOLLOWING'
                          : 'FOLLOW'}
                </button>
            )}
        </div>
    ),
    SuggestionBox: () => <div data-testid="suggestion-box" />,
}));

const mockUserProfile: UserProfile = {
    avatar_url: 'https://githubusercontent.com',
    login: 'octocat',
    name: 'octocat',
    location: 'San Francisco',
    followers: 1200,
    following: 15,
    bio: 'GitHub mascot',
    html_url: 'https://github.com',
    blog: 'https://github.blog',
    email: 'octocat@github.com',
};

const baseSearchState: SearchState = {
    data: null,
    loading: false,
    error: null,
    follow: {
        loading: false,
        error: null,
        isFollowing: false,
    },
};

describe('UserInfo', () => {
    const mockDispatch = vi.fn();

    const renderWithRouter = (
        ui: ReactElement,
        initialEntries = ['/user-details/octocat'],
    ) =>
        render(ui, {
            wrapper: ({ children }) => (
                <MemoryRouter initialEntries={initialEntries}>
                    {children}
                </MemoryRouter>
            ),
        });

    const mockStoreState = (
        searchOverrides: Partial<SearchState> = {},
        authOverrides: {
            token?: string | null;
            user?: UserProfile | null;
        } = {},
    ) => {
        const fakeState = {
            userSearch: { ...baseSearchState, ...searchOverrides },
            userAuth: {
                token: authOverrides.token ?? null,
                user: authOverrides.user ?? null,
            },
        };

        vi.mocked(useAppSelector).mockImplementation((selector) =>
            selector(fakeState as never),
        );
    };

    beforeEach(() => {
        vi.clearAllMocks();
        vi.mocked(useAppDispatch).mockReturnValue(mockDispatch);
    });

    it('renders loading state when loading is true', () => {
        mockStoreState({ loading: true });

        renderWithRouter(<UserInfo />);

        expect(screen.getByLabelText('Loading...')).toBeInTheDocument();
        expect(screen.queryByTestId('user-info-box')).not.toBeInTheDocument();
    });

    it('renders error message when error exists', () => {
        mockStoreState({ error: 'User not found' });

        renderWithRouter(<UserInfo />);

        expect(screen.getByText('Error: User not found')).toBeInTheDocument();
        expect(screen.queryByTestId('user-info-box')).not.toBeInTheDocument();
    });

    it('renders nothing when data is null and not loading or errored', () => {
        mockStoreState();

        const { container } = renderWithRouter(<UserInfo />);

        expect(container).toBeEmptyDOMElement();
    });

    it('renders UserInfoBox with user profile data when data is present', () => {
        mockStoreState({ data: mockUserProfile });

        renderWithRouter(<UserInfo />);

        expect(screen.getByTestId('user-info-box')).toBeInTheDocument();
        expect(screen.getByText('octocat')).toBeInTheDocument();
        expect(screen.getByText('San Francisco')).toBeInTheDocument();
    });

    it('dispatches followUser when Follow button is clicked by an authenticated user', () => {
        mockStoreState(
            { data: mockUserProfile },
            {
                token: 'ghp_test123',
                user: { ...mockUserProfile, login: 'yash' },
            },
        );

        renderWithRouter(<UserInfo />);

        fireEvent.click(screen.getByRole('button', { name: 'FOLLOW' }));

        expect(followUser).toHaveBeenCalledWith({
            userId: 'octocat',
            token: 'ghp_test123',
        });
        expect(mockDispatch).toHaveBeenCalledTimes(1);
    });

    it('renders followError alert without hiding UserInfoBox', () => {
        mockStoreState({
            data: mockUserProfile,
            follow: {
                loading: false,
                error: 'Failed to follow user',
                isFollowing: false,
            },
        });

        renderWithRouter(<UserInfo />);

        expect(screen.getByText('Failed to follow user')).toBeInTheDocument();
        expect(screen.getByTestId('user-info-box')).toBeInTheDocument();
    });
});
