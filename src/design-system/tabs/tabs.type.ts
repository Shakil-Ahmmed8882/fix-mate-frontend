import type { Dispatch, HTMLAttributes, ReactNode, SetStateAction } from "react";

export type Tab = { id: string; value: string; icon?: ReactNode };

export type TabsContextValue = {
  /** Always an array of tab ids, even in single-select mode. */
  activeTabs: string[];
  setActiveTabs: Dispatch<SetStateAction<string[]>>;
  multiple: boolean;
};

export type TabsProviderProps = {
  children: ReactNode;
  /** Pass with `setActiveTabs` for controlled mode; omit for uncontrolled. */
  activeTabs?: string[];
  setActiveTabs?: Dispatch<SetStateAction<string[]>>;
  defaultActive?: string | string[];
  multiple?: boolean;
};

export type TabsProps = {
  loading?: boolean;
  children: ReactNode;
} & HTMLAttributes<HTMLDivElement>;

export type TabItemProps = {
  tab: Tab;
  onSelect?: (activeTabs: string[]) => void;
  className?: string;
} & Omit<HTMLAttributes<HTMLButtonElement>, "onSelect">;
