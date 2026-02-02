export type TreeNodeId = string;

export type TreeNode = {
  id: TreeNodeId;
  label: string;
  parentId?: TreeNodeId;
  hasChildren: boolean;
};

export type LoadedTreeNode = TreeNode & {
  children?: TreeNodeId[];
  isLoading?: boolean;
  isExpanded?: boolean;
};

export type SelectionState = {
    checked: Set<TreeNodeId>;
    indeterminate: Set<TreeNodeId>;
};

export type FocusState = {
    activeId?: TreeNodeId;
  };

export type LoadChildren = (
    parentId?: TreeNodeId
) => Promise<TreeNode[]>;
  
export interface ComboboxProps {
//   loadChildren: LoadChildren;
  value: TreeNodeId[];
  onChange: (value: TreeNodeId[]) => void;
  placeholder?: string;
  disabled?: boolean;
}
  


export type ExpandedState = Set<TreeNodeId>;

  