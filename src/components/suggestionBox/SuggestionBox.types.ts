import type { GitHubUserSummary } from '@types';

export interface SuggestionBoxProps {
    data: GitHubUserSummary[];
    loading: boolean;
    error: string | null;
    followError?: string | null;
    canFollow: boolean;
    onRefresh: () => void;
    onFollow: (login: string) => void;
    onRemove: (login: string) => void;
    replaceError?: string | null;
}
