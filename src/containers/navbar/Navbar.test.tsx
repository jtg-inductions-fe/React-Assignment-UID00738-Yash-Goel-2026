import { MemoryRouter, Route, Routes } from 'react-router';

import { beforeEach, describe, expect, it, vi } from 'vitest';

import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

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

vi.mock('@store', () => ({
    useAppDispatch: () => mockDispatch,
    getUserProfile: (id: string) => mockGetUserProfile(id),
}));

vi.mock('@containers/accountMenu', () => ({
    AccountMenu: () => <div data-testid="account-menu">Account Menu</div>,
}));

describe('Navbar', () => {
    beforeEach(() => {
        mockNavigate.mockClear();
        mockDispatch.mockClear();
        mockGetUserProfile.mockClear();
    });

    it('renders search input and account menu', () => {
        render(
            <MemoryRouter initialEntries={['/my-profile']}>
                <Navbar />
            </MemoryRouter>,
        );

        expect(screen.getByPlaceholderText('Search User')).toBeInTheDocument();
        expect(screen.getByTestId('account-menu')).toBeInTheDocument();
    });

    it('syncs search box with route :id param and dispatches getUserProfile on mount', () => {
        render(
            <MemoryRouter initialEntries={['/user-details/test']}>
                <Routes>
                    <Route path="/user-details/:id" element={<Navbar />} />
                </Routes>
            </MemoryRouter>,
        );

        // Input pre-fills with the :id from URL
        expect(screen.getByPlaceholderText('Search User')).toHaveValue('test');

        // useEffect dispatches getUserProfile with trimmed ID
        expect(mockGetUserProfile).toHaveBeenCalledWith('test');
        expect(mockDispatch).toHaveBeenCalledTimes(1);
    });

    it('clears search input and navigates to /my-profile when :id param is absent or whitespace', () => {
        render(
            <MemoryRouter initialEntries={['/']}>
                <Routes>
                    <Route path="/" element={<Navbar />} />
                </Routes>
            </MemoryRouter>,
        );

        expect(screen.getByPlaceholderText('Search User')).toHaveValue('');
        expect(mockGetUserProfile).not.toHaveBeenCalled();
        expect(mockNavigate).toHaveBeenCalledWith('/my-profile');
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

        mockNavigate.mockClear(); // Clear the initial mount navigation from useEffect

        const searchInput = screen.getByPlaceholderText('Search User');
        await user.type(searchInput, ' user {Enter}');

        // Verifies trimming + encodeURIComponent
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
});
