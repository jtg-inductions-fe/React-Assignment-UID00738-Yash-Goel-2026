import { UserInfoBox } from '@components';
import { useAppSelector } from '@store';

export function UserInfo() {
    const { data, loading, error } = useAppSelector(
        (state) => state.userSearch,
    );

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    if (!data) {
        return null;
    }

    return <UserInfoBox user={data} />;
}
