<script setup lang="ts">
import { ref } from "vue";
import type { TreeMoveEvent, TreeOptions } from "@oruga-ui/oruga-next";

const options = ref<TreeOptions<string>>([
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

const lastMove = ref<TreeMoveEvent<string>>();

function onMove(move: TreeMoveEvent<string>): void {
    lastMove.value = move;
}
</script>

<template>
    <section>
        <o-tree v-model:options="options" draggable @move="onMove" />
        <p v-if="lastMove">
            Moved {{ lastMove.item }} to index {{ lastMove.to.index }}.
        </p>
    </section>
</template>
