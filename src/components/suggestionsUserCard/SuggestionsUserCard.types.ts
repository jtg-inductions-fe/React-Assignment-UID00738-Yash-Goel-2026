import type { GitHubUserSummary } from '@types';

export interface SuggestionsUserCardProps {
    user: GitHubUserSummary;
    canFollow: boolean;
    onFollow: (login: string) => void;
    onRemove: (login: string) => void;
}
