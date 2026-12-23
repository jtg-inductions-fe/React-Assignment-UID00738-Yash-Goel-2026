export interface AvatarButtonProps {
    src: string;
    alt: string;
    onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
    isOpen: boolean;
}
