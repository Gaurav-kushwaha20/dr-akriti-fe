export interface IBreadcrumbProps {
  Navone: string;
  Navtwo: string;
}

export interface SidebarProps {
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

export interface IUpdateProps {
  updateId: string;
}

export interface IDetailsProps {
  id: string;
}

export interface IOption {
  label: string;
  value: string | number;
}
