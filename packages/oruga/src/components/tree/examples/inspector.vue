<script setup lang="ts">
import type { InspectData } from "@docs";
import type {
    TreeClasses,
    TreeItemClasses,
    TreeProps,
    TreeItemProps,
} from "../props";

const inspectData: InspectData<
    TreeClasses & TreeItemClasses,
    TreeProps<unknown, boolean> & TreeItemProps<unknown>
> = {
    rootClass: {
        class: "rootClass",
        description: "Class of the root element.",
    },
    disabledClass: {
        class: "disabledClass",
        description: "Class of the root element when disabled.",
        properties: ["disabled"],
        action: (data): void => {
            data.disabled = true;
        },
    },
    draggableClass: {
        class: "draggableClass",
        description: "Class of the root element when draggable.",
        properties: ["draggable"],
        action: (data): void => {
            data.draggable = true;
        },
    },
    selectableClass: {
        class: "selectableClass",
        description: "Class of the root element when selectable.",
        properties: ["selectable"],
        action: (data): void => {
            data.selectable = true;
        },
    },
    filterableClass: {
        class: "filterableClass",
        description: "Class of the root element when filterable.",
        properties: ["filterable"],
        action: (data): void => {
            data.filterable = true;
        },
    },
    multipleClass: {
        class: "multipleClass",
        description: "Class of the root element when multiple.",
        properties: ["multiple"],
        action: (data): void => {
            data.multiple = true;
        },
    },
    headerClass: {
        class: "headerClass",
        description: "Class of the header slot wrapper element.",
    },
    footerClass: {
        class: "footerClass",
        description: "Class of the footer slot wrapper element.",
    },
    emptyClass: {
        class: "emptyClass",
        description: "Class of the empty slot wrapper element.",
        action: (data): void => {
            data.options = [];
        },
    },
    filterClass: {
        class: "filterClass",
        description: "Class of the filter wrapper element.",
    },
    listClass: {
        class: "listClass",
        description: "Class of the tree list element.",
    },
    itemClass: {
        class: "itemClass",
        subitem: "treeitem",
        description: "Class of the tree item element.",
    },
    itemSelectableClass: {
        class: "itemSelectableClass",
        subitem: "treeitem",
        description: "Class of the tree item element when selectable.",
    },
    itemSelectedClass: {
        class: "itemSelectedClass",
        subitem: "treeitem",
        description: "Class of the tree item element when selected.",
    },
    itemFocusedClass: {
        class: "itemFocusedClass",
        subitem: "treeitem",
        description: "Class of the tree item element when focused.",
    },
    itemDisabledClass: {
        class: "itemDisabledClass",
        subitem: "treeitem",
        properties: ["disabled"],
        description: "Class of the tree item element when disabled.",
        action: (data): void => {
            data.disabled = true;
        },
    },
    itemDraggingClass: {
        class: "itemDraggingClass",
        subitem: "treeitem",
        description: "Class of the tree item element while it is being dragged.",
    },
    itemDropBeforeClass: {
        class: "itemDropBeforeClass",
        subitem: "treeitem",
        description: "Class of a tree item when the drop position is before it.",
    },
    itemDropInsideClass: {
        class: "itemDropInsideClass",
        subitem: "treeitem",
        description: "Class of a tree item when the drop position is inside it.",
    },
    itemDropAfterClass: {
        class: "itemDropAfterClass",
        subitem: "treeitem",
        description: "Class of a tree item when the drop position is after it.",
    },
    itemToggleIconClass: {
        class: "itemToggleIconClass",
        subitem: "treeitem",
        properties: ["toggleIcon"],
        description: "Class of the tree item toggle icon element.",
    },
    itemLabelClass: {
        class: "itemLabelClass",
        subitem: "treeitem",
        properties: ["label"],
        description: "Class of the tree item label element element.",
    },
    itemIconClass: {
        class: "itemIconClass",
        subitem: "treeitem",
        properties: ["icon"],
        description: "Class of the tree item icon element.",
    },
    subtreeClass: {
        class: "subtreeClass",
        subitem: "treeitem",
        description: "Class of a subtree element of a tree item.",
    },
    checkboxClass: {
        class: "checkboxClass",
        subitem: "listitem",
        description: "Class for the HTML checkbox element when checkable.",
        properties: ["checkable"],
        action: (data): void => {
            data.checkable = true;
        },
    },
    checkboxAttrs: {
        class: "checkboxAttrs",
        description: "Properties to apply on the internal checkbox component.",
        relatedComponent: "Checkbox",
    },
    inputAttrs: {
        class: "inputAttrs",
        description: "Properties to apply on the internal input component.",
        relatedComponent: "Input",
    },
};
</script>

<template>
    <inspector-wrapper v-slot="props" :inspect-data="inspectData">
        <o-tree v-bind="props">
            <o-tree-item v-bind="props" icon="info-circle" label="Info" />
            <o-tree-item v-bind="props" icon="cog" label="Subtree" expanded>
                <o-tree-item v-bind="props" icon="user" label="Users" />
                <o-tree-item
                    v-bind="props"
                    icon="money-bill"
                    label="Payments"
                    disabled />
            </o-tree-item>
        </o-tree>
    </inspector-wrapper>
</template>
