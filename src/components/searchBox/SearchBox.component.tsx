import { Search as SearchIcon } from '@mui/icons-material';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';

import { BaseInputProps } from '@components/components.types';

export function SearchBox({ value, onChange, placeholder }: BaseInputProps) {
    return (
        <TextField
            id="search-box"
            label="Search User"
            fullWidth
            type="search"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={placeholder}
            slotProps={{
                htmlInput: { 'aria-label': placeholder },
                input: {
                    startAdornment: (
                        <InputAdornment position="start">
                            <SearchIcon color="action" />
                        </InputAdornment>
                    ),
                },
            }}
        />
    );
}
