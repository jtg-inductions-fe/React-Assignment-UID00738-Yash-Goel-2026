import { useCallback, useEffect, useRef, useState } from 'react';

import { type UserFollowerItem, UserFollowers } from '@components';
import { fetchUserFollowers } from '@services/user.service';
import type { GitHubUserSummary } from '@types';

import { FOLLOWERS_PER_PAGE } from './UserFollowers.constants';
import type { UserFollowersContainerProps } from './UserFollowers.types';

export function UserFollowersContainer({
    username,
    onBack,
}: UserFollowersContainerProps) {
    const [followers, setFollowers] = useState<GitHubUserSummary[]>([]);
    const [loading, setLoading] = useState(false);
    const [loadingMore, setLoadingMore] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasMore, setHasMore] = useState(true);

    const pageRef = useRef<number>(1);
    const sentinelRef = useRef<HTMLDivElement | null>(null);
    const isFetchingRef = useRef<boolean>(false);

    const loadFollowers = useCallback(
        async (page: number, signal?: AbortSignal) => {
            if (isFetchingRef.current) return;
            isFetchingRef.current = true;

            if (page === 1) {
                setLoading(true);
                setError(null);
            } else {
                setLoadingMore(true);
            }

            try {
                const data = await fetchUserFollowers(
                    username,
                    page,
                    FOLLOWERS_PER_PAGE,
                    signal,
                );

                setFollowers((prev) =>
                    page === 1 ? data : [...prev, ...data],
                );
                setHasMore(data.length === FOLLOWERS_PER_PAGE);
                pageRef.current = page;
            } catch (err) {
                if (err instanceof DOMException && err.name === 'AbortError') {
                    return;
                }
                setError(
                    err instanceof Error
                        ? err.message
                        : 'Failed to load followers.',
                );
            } finally {
                isFetchingRef.current = false;
                setLoading(false);
                setLoadingMore(false);
            }
        },
        [username],
    );

    useEffect(() => {
        const controller = new AbortController();
        pageRef.current = 1;
        setHasMore(true);
        void loadFollowers(1, controller.signal);
        return () => controller.abort();
    }, [loadFollowers]);

    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!sentinel || !hasMore || loading) return;

        const observer = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !isFetchingRef.current) {
                    void loadFollowers(pageRef.current + 1);
                }
            },
            { rootMargin: '120px' },
        );

        observer.observe(sentinel);
        return () => observer.disconnect();
    }, [hasMore, loading, loadFollowers]);

    const mappedFollowers: UserFollowerItem[] = followers.map((follower) => ({
        id: follower.id,
        login: follower.login,
        avatar_url: follower.avatar_url,
        profileUrl: `/user-details/${encodeURIComponent(follower.login)}`,
    }));

    return (
        <>
            <UserFollowers
                followers={mappedFollowers}
                loading={loading}
                loadingMore={loadingMore}
                error={error}
                onBack={onBack}
            />
            {hasMore && !loading && <div ref={sentinelRef} />}
        </>
    );
}
