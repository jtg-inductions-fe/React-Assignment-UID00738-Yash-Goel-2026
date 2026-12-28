import SearchIcon from '@mui/icons-material/Search';
import Autocomplete from '@mui/material/Autocomplete';
import CircularProgress from '@mui/material/CircularProgress';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';

import { SearchBoxOption } from '@components';

import type { SearchBoxProps } from './SearchBox.types';

export function SearchBox({
    placeholder,
    loading = false,
    ...autocompleteProps
}: SearchBoxProps) {
    return (
        <Autocomplete
            id="search-box"
            freeSolo
            fullWidth
            loading={loading}
            filterOptions={(x) => x}
            getOptionLabel={(option) =>
                typeof option === 'string' ? option : option.login
            }
            renderOption={(
                props: React.HTMLAttributes<HTMLLIElement> & {
                    key?: React.Key;
                },
                option,
            ) => {
                const { key, ...optionProps } = props;
                return (
                    <SearchBoxOption
                        key={key ?? option.id}
                        option={option}
                        {...optionProps}
                    />
                );
            }}
            renderInput={(params) => (
                <TextField
                    {...params}
                    size="small"
                    placeholder={placeholder}
                    slotProps={{
                        htmlInput: {
                            ...params.inputProps,
                            type: 'text',
                            'aria-label': placeholder,
                        },
                        input: {
                            ...params.InputProps,
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon color="action" />
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <>
                                    {loading && (
                                        <CircularProgress
                                            color="inherit"
                                            size={18}
                                        />
                                    )}
                                    {params.InputProps.endAdornment}
                                </>
                            ),
                        },
                    }}
                />
            )}
            {...autocompleteProps}
        />
    );
}
