import { UserInfoBox } from '@components';
import { useAppSelector } from '@store';
import { AuthenticatedUserProfile } from '@types';

export function Profile() {
    const user: AuthenticatedUserProfile | null = useAppSelector(
        (state) => state.userAuth.user,
    );

    return user ? <UserInfoBox user={user} /> : <></>;
}
