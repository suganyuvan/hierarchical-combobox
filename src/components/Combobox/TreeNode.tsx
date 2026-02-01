import { useContext } from "react";
import { ComboboxContext } from "./Combobox.context";
import type { TreeNodeId } from "./Combobox.types";

type TreeNodeProps = {
    nodeId: TreeNodeId;
};

export function TreeNode({nodeId}:TreeNodeProps) {
    const ctx = useContext(ComboboxContext);
    if (!ctx) return null;

    const {nodes,selection,toggleNode} =ctx;

    const node = nodes.get(nodeId);
    if (!node) return null;

    const children = Array.from(nodes.values()).filter((n) => n.parentId === nodeId);

    // const checked = selection.checked.has(nodeId);

    const checkedChildrenCount = children.filter((c) => selection.checked.has(c.id)).length;

    const isLeaf = children.length === 0;

    const checked = isLeaf ? selection.checked.has(nodeId) : checkedChildrenCount === children.length;

    const isIndeterminate = !isLeaf && checkedChildrenCount > 0 && checkedChildrenCount < children.length;

    return (
    <div style={{paddingLeft:16}}>
        <label>
            <input 
                type="checkbox" 
                checked = {checked}
                ref={(el) => {
                    if (el) el.indeterminate = isIndeterminate;
                }}
                onChange={() => toggleNode(nodeId)}
            />
            {node.label}
        </label>

        {children.map((child) => (
            <TreeNode key={child.id} nodeId={child.id} />
        ))}
    </div>
    );
    
}