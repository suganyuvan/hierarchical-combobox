import type { TreeNode } from "./Combobox.types";


export const mockTreeData: TreeNode[] = [
    { id: "fruits", label: "Fruits", hasChildren: true },
    { id: "apple", label: "Apple", parentId: "fruits", hasChildren: false },
    { id: "banana", label: "Banana", parentId: "fruits", hasChildren: false },
    
    { id: "vegetables", label: "Vegetables", hasChildren: true },
    { id: "carrot", label: "Carrot", parentId: "vegetables", hasChildren: false },
]