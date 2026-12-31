import { useCallback, useEffect, useRef, useState } from 'react';

import { SuggestionBox } from '@components';
import {
    fetchSuggestedUsers,
    followUser as followUserService,
} from '@services/user.service';
import { useAppSelector } from '@store';
import type { GitHubUserSummary } from '@types';

import { SUGGESTIONS_COUNT } from './SuggestionBox.constants';

export function SuggestionBoxContainer() {
    const token = useAppSelector((state) => state.userAuth.token);
    const currentUser = useAppSelector((state) => state.userAuth.user);

    const [suggestions, setSuggestions] = useState<GitHubUserSummary[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [followError, setFollowError] = useState<string | null>(null);
    const [replaceError, setReplaceError] = useState<string | null>(null);
    const sinceCursorRef = useRef<number>(0);

    const canFollow = Boolean(currentUser && token);

    const loadSuggestions = useCallback(async (signal?: AbortSignal) => {
        setLoading(true);
        setError(null);
        setFollowError(null);
        setReplaceError(null);

        try {
            const users = await fetchSuggestedUsers(
                sinceCursorRef.current,
                SUGGESTIONS_COUNT,
                signal,
            );
            if (users.length > 0) {
                sinceCursorRef.current = users[users.length - 1].id;
            }
            setSuggestions(users);
        } catch (err) {
            if (err instanceof DOMException && err.name === 'AbortError') {
                return;
            }
            setError(
                err instanceof Error
                    ? err.message
                    : 'Failed to load suggestions.',
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        void loadSuggestions(controller.signal);
        return () => controller.abort();
    }, [loadSuggestions]);

    const handleRefresh = () => {
        void loadSuggestions();
    };

    const handleRemove = async (login: string) => {
        setFollowError(null);
        setReplaceError(null);

        try {
            const [replacement] = await fetchSuggestedUsers(
                sinceCursorRef.current,
                1,
            );
            if (replacement) {
                sinceCursorRef.current = replacement.id;
                setSuggestions((prev) =>
                    prev.map((user) =>
                        user.login === login ? replacement : user,
                    ),
                );
            } else {
                setSuggestions((prev) =>
                    prev.filter((user) => user.login !== login),
                );
            }
        } catch (err) {
            setSuggestions((prev) =>
                prev.filter((user) => user.login !== login),
            );
            setReplaceError(
                err instanceof Error
                    ? err.message
                    : 'Failed to load replacement suggestion.',
            );
        }
    };

    const handleFollow = async (login: string) => {
        if (!token) return;
        setFollowError(null);

        try {
            await followUserService(login, token);
            await handleRemove(login);
        } catch (err) {
            setFollowError(
                err instanceof Error ? err.message : 'Failed to follow user.',
            );
        }
    };

    return (
        <SuggestionBox
            data={suggestions}
            loading={loading}
            error={error}
            followError={followError}
            replaceError={replaceError}
            canFollow={canFollow}
            onRefresh={handleRefresh}
            onFollow={(login) => void handleFollow(login)}
            onRemove={(login) => void handleRemove(login)}
        />
    );
}
