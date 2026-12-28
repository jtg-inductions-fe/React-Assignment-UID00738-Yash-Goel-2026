/* This configuration applies Prettier formatting and ESLint linting to all staged `.ts` and `.tsx` files */
export default {
    'src/**/*.{ts,tsx}': ['eslint --fix', 'prettier --write'],
    '!(src/**/*.{ts,tsx})': 'prettier --write --ignore-unknown',
};
