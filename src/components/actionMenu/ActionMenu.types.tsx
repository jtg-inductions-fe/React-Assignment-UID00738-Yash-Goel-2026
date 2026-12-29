export interface ActionMenuItem {
    id: string;
    label: string;
    onClick: () => void;
    disabled?: boolean;
}

export interface ActionMenuProps {
    id: string;
    anchorEl: null | HTMLElement;
    open: boolean;
    onClose: () => void;
    ariaLabel: string;
    items: ActionMenuItem[];
}
