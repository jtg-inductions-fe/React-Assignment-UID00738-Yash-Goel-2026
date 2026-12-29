import { MemoryRouter, Route, Routes } from 'react-router';

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { GitHubUserSummary } from '@types';

import { SEARCH_DEBOUNCE_MS, SEARCH_LIMIT } from './Navbar.constants';
import { Navbar } from './Navbar.container';

const mockNavigate = vi.fn();
vi.mock('react-router', async () => {
    const actual = await vi.importActual('react-router');
    return {
        ...actual,
        useNavigate: () => mockNavigate,
    };
});

const mockDispatch = vi.fn();
const mockGetUserProfile = vi.fn((id: string) => ({
    type: 'user/getUserProfile',
    payload: id,
}));

type MockAuthState = {
    user: { login: string; avatar_url?: string } | null;
    token: string | null;
};

const defaultAuthState: MockAuthState = {
    user: { login: 'octocat', avatar_url: 'https://example.com/avatar.png' },
    token: 'mock-token',
};

let mockAuthState: MockAuthState = { ...defaultAuthState };

vi.mock('@store', () => ({
    useAppDispatch: () => mockDispatch,
    useAppSelector: (
        selector: (state: { userAuth: typeof mockAuthState }) => unknown,
    ) => selector({ userAuth: mockAuthState }),
    getUserProfile: (id: string) => mockGetUserProfile(id),
}));

const mockSearchUsers =
    vi.fn<
        (
            query: string,
            limit?: number,
            signal?: AbortSignal,
        ) => Promise<GitHubUserSummary[]>
    >();

vi.mock('@services/user.service', () => ({
    searchUsers: (query: string, limit?: number, signal?: AbortSignal) =>
        mockSearchUsers(query, limit, signal),
}));

vi.mock('@containers/accountMenu', () => ({
    AccountMenu: () => <div data-testid="account-menu">Account Menu</div>,
}));

const mockUsers: GitHubUserSummary[] = [
    { id: 1, login: 'octocat', avatar_url: 'https://example.com/octocat.png' },
    {
        id: 2,
        login: 'torvalds',
        avatar_url: 'https://example.com/torvalds.png',
    },
];

describe('Navbar', () => {
    beforeEach(() => {
        mockAuthState = { ...defaultAuthState };
        mockNavigate.mockClear();
        mockDispatch.mockClear();
        mockGetUserProfile.mockClear();
        mockSearchUsers.mockReset();
        mockSearchUsers.mockResolvedValue([]);
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it('renders search input and account menu when authenticated', () => {
        render(
            <MemoryRouter initialEntries={['/my-profile']}>
                <Navbar />
            </MemoryRouter>,
        );

        expect(screen.getByPlaceholderText('Search User')).toBeInTheDocument();
        expect(screen.getByTestId('account-menu')).toBeInTheDocument();
        expect(
            screen.queryByRole('button', { name: 'Login' }),
        ).not.toBeInTheDocument();
    });

    it('renders Login button instead of account menu when unauthenticated', () => {
        mockAuthState = { user: null, token: null };

        render(
            <MemoryRouter initialEntries={['/my-profile']}>
                <Navbar />
            </MemoryRouter>,
        );

        expect(
            screen.getByRole('button', { name: 'Login' }),
        ).toBeInTheDocument();
        expect(screen.queryByTestId('account-menu')).not.toBeInTheDocument();
    });

    it('navigates to /login when Login button is clicked', async () => {
        const user = userEvent.setup();
        mockAuthState = { user: null, token: null };

        render(
            <MemoryRouter initialEntries={['/user-details/ameer-wajid-ali']}>
                <Navbar />
            </MemoryRouter>,
        );

        await user.click(screen.getByRole('button', { name: 'Login' }));

        expect(mockNavigate).toHaveBeenCalledWith('/login');
    });

    it.each<MockAuthState>([
        { user: { login: 'octocat' }, token: null },
        { user: null, token: 'mock-token' },
    ])(
        'renders Login button when only user or token is present (partial session: %o)',
        (partialState) => {
            mockAuthState = partialState;

            render(
                <MemoryRouter
                    initialEntries={['/user-details/ameer-wajid-ali']}
                >
                    <Navbar />
                </MemoryRouter>,
            );

            expect(
                screen.getByRole('button', { name: 'Login' }),
            ).toBeInTheDocument();
            expect(
                screen.queryByTestId('account-menu'),
            ).not.toBeInTheDocument();
        },
    );

    it('syncs search box with route :id param and dispatches getUserProfile on mount', () => {
        render(
            <MemoryRouter initialEntries={['/user-details/test']}>
                <Routes>
                    <Route path="/user-details/:id" element={<Navbar />} />
                </Routes>
            </MemoryRouter>,
        );

        expect(screen.getByPlaceholderText('Search User')).toHaveValue('test');
        expect(mockGetUserProfile).toHaveBeenCalledWith('test');
        expect(mockDispatch).toHaveBeenCalledTimes(1);
    });

    it('clears search input and does not dispatch or redirect when :id param is absent', () => {
        render(
            <MemoryRouter initialEntries={['/']}>
                <Routes>
                    <Route path="/" element={<Navbar />} />
                </Routes>
            </MemoryRouter>,
        );

        expect(screen.getByPlaceholderText('Search User')).toHaveValue('');
        expect(mockGetUserProfile).not.toHaveBeenCalled();
        expect(mockNavigate).not.toHaveBeenCalled();
    });

    it('navigates to encoded /user-details/:id when user types an ID and presses Enter', async () => {
        const user = userEvent.setup();

        render(
            <MemoryRouter initialEntries={['/my-profile']}>
                <Routes>
                    <Route path="/my-profile" element={<Navbar />} />
                </Routes>
            </MemoryRouter>,
        );

        const searchInput = screen.getByPlaceholderText('Search User');
        await user.type(searchInput, ' user {Enter}');

        expect(mockNavigate).toHaveBeenCalledWith('/user-details/user');
    });

    it('navigates to /my-profile when Enter is pressed with empty or whitespace-only input', async () => {
        const user = userEvent.setup();

        render(
            <MemoryRouter initialEntries={['/user-details/test']}>
                <Routes>
                    <Route path="/user-details/:id" element={<Navbar />} />
                </Routes>
            </MemoryRouter>,
        );

        mockNavigate.mockClear();

        const searchInput = screen.getByPlaceholderText('Search User');
        await user.clear(searchInput);
        await user.type(searchInput, '   {Enter}');

        expect(mockNavigate).toHaveBeenCalledWith('/my-profile');
    });

    it('debounces searchUsers calls and renders autocomplete options', async () => {
        mockSearchUsers.mockResolvedValue(mockUsers);
        const user = userEvent.setup();

        render(
            <MemoryRouter initialEntries={['/my-profile']}>
                <Navbar />
            </MemoryRouter>,
        );

        const searchInput = screen.getByPlaceholderText('Search User');
        await user.type(searchInput, 'octo');

        // Should wait for debounce before calling searchUsers
        await waitFor(
            () => {
                expect(mockSearchUsers).toHaveBeenCalledWith(
                    'octo',
                    SEARCH_LIMIT,
                    expect.any(AbortSignal),
                );
            },
            { timeout: SEARCH_DEBOUNCE_MS + 1000 },
        );

        expect(await screen.findByText('octocat')).toBeInTheDocument();
        expect(screen.getByText('torvalds')).toBeInTheDocument();
    });

    it('navigates to /user-details/:login when selecting a user from autocomplete options', async () => {
        mockSearchUsers.mockResolvedValue(mockUsers);
        const user = userEvent.setup();

        render(
            <MemoryRouter initialEntries={['/my-profile']}>
                <Navbar />
            </MemoryRouter>,
        );

        const searchInput = screen.getByPlaceholderText('Search User');
        await user.type(searchInput, 'octo');

        const option = await screen.findByText('octocat');
        await user.click(option);

        expect(mockNavigate).toHaveBeenCalledWith('/user-details/octocat');
    });
});
