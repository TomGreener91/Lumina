import type { NavItem } from '@/types';

export interface TreeOption {
  key: string;
  value: string | undefined;
  label: string;
}

const indent = (depth: number) => '\u00A0'.repeat(depth * 4);

/** Folders only, indented by depth, for "parent" dropdowns. */
export const folderSelectOptions = (items: NavItem[], depth = 0): TreeOption[] =>
  items.flatMap((item) =>
    item.children
      ? [
          {
            key: item.dirPath || item.path || item.title,
            value: item.dirPath,
            label: `${indent(depth)}📂 ${item.title}`,
          },
          ...folderSelectOptions(item.children, depth + 1),
        ]
      : [],
  );

/** Every folder and page, indented by depth, for the "item to move" dropdown. */
export const itemSelectOptions = (items: NavItem[], depth = 0): TreeOption[] =>
  items.flatMap((item) => [
    {
      key: item.dirPath || item.filePath || item.path || item.title,
      value: item.children ? item.dirPath : item.filePath,
      label: `${indent(depth)}${item.children ? '📂' : '📄'} ${item.title}`,
    },
    ...(item.children ? itemSelectOptions(item.children, depth + 1) : []),
  ]);
