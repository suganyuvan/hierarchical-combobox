import { useState,useId,useMemo } from "react";
import { ComboboxContext } from "./Combobox.context";
import { mockTreeData } from "./Combobox.mock";
import type { TreeNodeId,ComboboxProps } from "./Combobox.types";
import { TreeNode } from "./TreeNode";

export function Combobox(_props : ComboboxProps){
    const [isOpen, setIsOpen] = useState(false);
    // const [checked,setChecked] = useState<Set<TreeNodeId>>(new Set());
    const checked = useMemo(() => new Set(_props.value),[_props.value]);
    const listboxId = useId();
    const labelId = useId();

    const toggleNode = (id: TreeNodeId) => {
            const next = new Set(checked);
            const isChecked = next.has(id);

            const descendants = getDescendants(id);

            if (isChecked) {
                next.delete(id);
                descendants.forEach((d) => next.delete(d.id));
            } else {
                next.add(id);
                descendants.forEach((d) => next.add(d.id));
            }
            
            _props.onChange(Array.from(next));
            // apply to children
            // const children  = getChildren(id);
            // children.forEach((child) => {
            //     if (isChecked) {
            //         next.delete(child.id);
            //     }else {
            //         next.add(child.id);
            //     }
            // });

            // const parentId = getParent(id);
            //     if (parentId) {
            //         const state = getParentState(parentId, next);

            //         if (state === "checked") {
            //             next.add(parentId);
            //         } else {
            //             next.delete(parentId);
            //         }
            //     }

            return next;
        };

    const nodes = useMemo(() => {
        const map  = new Map<TreeNodeId, any>();
        mockTreeData.forEach((node) => {
            map.set(node.id,node);
        });
        return map;
    }, []);

    const  getChildren = (id:TreeNodeId) =>  
        mockTreeData.filter((n) => n.parentId === id);

    const getDescendants = (id: TreeNodeId): { id: TreeNodeId }[] => {
        const result: { id: TreeNodeId }[] = [];
      
        const walk = (parentId: TreeNodeId) => {
          const children = getChildren(parentId);
          children.forEach((child) => {
            result.push(child);
            walk(child.id);
          });
        };
      
        walk(id);
        return result;
      };

    // const getParent = (id:TreeNodeId) => 
    //     mockTreeData.find((n) => n.id === id) ?.parentId ?? null;   

    // const getParentState = (parentId: TreeNodeId, checked: Set<TreeNodeId>) => {
    //     const children = getChildren(parentId);
    //     const checkedCount = children.filter((c) => checked.has(c.id)).length;
      
    //     if (checkedCount === 0) return "unchecked";
    //     if (checkedCount === children.length) return "checked";
    //     return "indeterminate";
    //   };
      

    return (
        <ComboboxContext.Provider
            value={{
                nodes,
                selection: { checked,indeterminate: new Set(),},
                toggleNode,
            }}
        >
        <div>
            <div     
            >
                <label id={labelId}>Select items</label>
                <input 
                    role="combobox"
                    aria-labelledby={labelId}
                    aria-expanded={isOpen}
                    aria-controls={listboxId}
                    aria-haspopup="listbox"
                    type="text"
                    placeholder={_props.placeholder}
                    onFocus={() => setIsOpen(true)}
                    onKeyDown={(e) => {
                        if (e.key === "Enter")  setIsOpen(true);
                        if (e.key === "Escape") setIsOpen(false);
                    }}
                />

            </div>
            {isOpen && (
                <div role="listbox" id={listboxId}>
                    {/* {mockTreeData
                        .filter((node) => !node.parentId )
                        .map((parent) => (
                            <div key={parent.id}>
                                <label>
                                    <input
                                        type="checkbox"
                                        checked = {checked.has(parent.id)}
                                        ref={(el) => {
                                            if (!el) return ;
                                            const state  = getParentState(parent.id,checked);
                                            el.indeterminate =state === "indeterminate";
                                        }}
                                        onChange={() => toggleNode(parent.id)}
                                    />
                                    {parent.label}

                                    <div style={{ paddingLeft: 16 }}>
                                        {mockTreeData
                                            .filter((child) => child.parentId === parent.id)
                                            .map((child) => (
                                                <label key={child.id}>
                                                    <input
                                                        type="checkbox"
                                                        checked = {checked.has(child.id)}
                                                        onChange={() => toggleNode(child.id)}   
                                                    />
                                                        {child.label}
                                                </label>
                                            ))
                                        }
                                    </div>
                                </label>
                            </div>
                        ))
                    } */}
                    {
                        Array.from(nodes.values())
                            .filter((n) => !n.parentId)
                            .map((root) => (
                                <TreeNode key={root.id} nodeId={root.id} />
                            ))
                    }
                </div>
            )}
        </div>
    </ComboboxContext.Provider>
        
    );
}