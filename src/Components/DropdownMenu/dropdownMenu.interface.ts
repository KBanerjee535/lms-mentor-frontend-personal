interface MenuItems {
  label: string;
  action: () => void;
}

export interface DropdownMenuProps {
  menuItems: MenuItems[];
  buttonIcon: React.ReactNode;
  menuWidth?: number;
}