    import { createContext } from "react";

    import type { 
        TreeNodeId,
        LoadedTreeNode,
        SelectionState,
        // FocusState, 
    } from "./Combobox.types";

    export type ComboboxContextValue = {
        nodes: Map<TreeNodeId,LoadedTreeNode>;
        selection: SelectionState;
        toggleNode: (id: TreeNodeId) => void;
        // focus: FocusState;
        // expanded: Set<TreeNodeId>;
    };

    export const ComboboxContext = 
        createContext<ComboboxContextValue | null>(null);