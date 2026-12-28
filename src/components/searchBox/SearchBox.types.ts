import type { AutocompleteProps } from '@mui/material/Autocomplete';
import type { TextFieldProps } from '@mui/material/TextField';

import type { GitHubUserSummary } from '@types';

export interface SearchBoxProps
    extends Pick<
            AutocompleteProps<GitHubUserSummary, false, false, true>,
            'options' | 'loading' | 'inputValue' | 'onInputChange' | 'onChange'
        >,
        Pick<TextFieldProps, 'placeholder'> {}
