import type { Indexer, ProviderItem } from "@/composables";
import type { TreeItemProps } from "./props";

export type TreeComponent<T> = {
    id: string;
    disabled: boolean;
    draggable: boolean;
    multiple: boolean;
    collapsable: boolean;
    checkable: boolean;
    selectable: boolean;
    selected: T | T[] | undefined;
    focsuedItem: TreeItem<T> | undefined;
    draggedItem: TreeItem<T> | undefined;
    dropTarget: TreeItem<T> | undefined;
    dropPosition: "before" | "inside" | "after" | undefined;
    toggleIcon: string;
    iconPack: string;
    iconSize: string;
    indexer: Indexer;
    selectItem: (value: TreeItem<T>, selection: boolean) => void;
    focusItem: (value: TreeItem<T>) => void;
};

export type TreeItemComponent<T> = Required<
    Pick<TreeItemProps<T>, "value" | "expanded" | "label" | "disabled">
> & {
    children: TreeItem<T>[];
    hasChildren: boolean;
    isViable: boolean;
    setExpand: (state: boolean) => void;
    setHidden: (state: boolean) => void;
};

export type TreeItem<T> = ProviderItem<TreeItemComponent<T>>;

export type SubtreeComponent = {
    expanded: boolean;
};

export type TreeMoveLocation<T> = {
    /** Value of the parent item, undefined when the item is at the root */
    parentValue?: T;
    /** Item index within its parent */
    index: number;
};

export type TreeMoveEvent<T> = {
    /** Value of the moved item */
    item: T;
    /** Original parent and index */
    from: TreeMoveLocation<T>;
    /** New parent and index */
    to: TreeMoveLocation<T>;
};
