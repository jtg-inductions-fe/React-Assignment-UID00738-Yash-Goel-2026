import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';

import type { GitHubUserSummary } from '@types';

interface SearchBoxOptionProps extends React.HTMLAttributes<HTMLLIElement> {
    option: GitHubUserSummary;
}

export function SearchBoxOption({ option, ...props }: SearchBoxOptionProps) {
    return (
        <Box
            component="li"
            {...props}
            sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}
        >
            <Avatar
                src={option.avatar_url}
                alt={option.login}
                sx={{ width: 24, height: 24 }}
            />
            {option.login}
        </Box>
    );
}
