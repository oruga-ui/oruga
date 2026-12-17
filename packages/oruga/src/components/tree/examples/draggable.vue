<script setup lang="ts">
import { ref } from "vue";

interface Node {
    label: string;
    value: string;
    options?: Node[];
}

const options = ref<Node[]>([
    {
        label: "Documents",
        value: "documents",
        options: [
            { label: "Resume.doc", value: "resume" },
            { label: "Expenses.doc", value: "expenses" },
        ],
    },
    { label: "Images", value: "images" },
]);

function getList(parentValue?: string): Node[] {
    if (parentValue === undefined) return options.value;
    const parent = findNode(parentValue)!;
    return (parent.options ??= []);
}

function findNode(value: string, list = options.value): Node | undefined {
    for (const node of list) {
        if (node.value === value) return node;
        const found = node.options && findNode(value, node.options);
        if (found) return found;
    }
}

/** The component does not change the data itself, so apply the move here. */
function onMove(
    item: string,
    from: { index: number; parentValue?: string },
    to: { index: number; parentValue?: string },
): void {
    const node = findNode(item)!;
    getList(from.parentValue).splice(from.index, 1);
    getList(to.parentValue).splice(to.index, 0, node);
}
</script>

<template>
    <section>
        <o-tree
            :options="options"
            draggable
            :collapsable="false"
            @move="onMove" />
    </section>
</template>
