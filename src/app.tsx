import { BrowserRouter } from 'react-router';

import { Provider } from 'react-redux';

import { CssBaseline, ThemeProvider } from '@mui/material';

import { AppRoutes } from '@routes';
import { store } from '@store';
import { theme } from '@theme';

export const App = () => (
    <Provider store={store}>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <BrowserRouter>
                <AppRoutes />
            </BrowserRouter>
        </ThemeProvider>
    </Provider>
);
