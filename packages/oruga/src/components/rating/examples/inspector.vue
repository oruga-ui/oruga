<script setup lang="ts">
import type { InspectData } from "@docs";
import type { RatingClasses, RatingProps } from "../props";

const inspectData: InspectData<RatingClasses, RatingProps> = {
    rootClass: {
        class: "rootClass",
        description: "Class of the root element.",
    },
    sizeClass: {
        class: "sizeClass",
        description: "Class of the root element with size.",
        properties: ["size"],
        suffixes: ["small", "medium", "large"],
        action: (data): void => {
            data.size = "large";
        },
    },
    variantClass: {
        class: "variantClass",
        description: "Class of the root element with variant.",
        properties: ["variant"],
        suffixes: ["primary", "info", "warning", "danger"],
        action: (data): void => {
            data.variant = "warning";
        },
    },
    disabledClass: {
        class: "disabledClass",
        description: "Class of the root element when disabled.",
        properties: ["disabled"],
        action: (data): void => {
            data.disabled = true;
        },
    },
    readonlyClass: {
        class: "readonlyClass",
        description: "Class of the root element when read-only.",
        properties: ["readonly"],
        action: (data): void => {
            data.readonly = true;
        },
    },
    itemsClass: {
        class: "itemsClass",
        description: "Class of the element wrapping the items.",
    },
    itemClass: {
        class: "itemClass",
        description: "Class of the item elements.",
    },
    itemActiveClass: {
        class: "itemActiveClass",
        description: "Class of the item elements when filled.",
        properties: ["modelValue"],
        action: (data): void => {
            data.modelValue = 3;
        },
    },
    inputClass: {
        class: "inputClass",
        description: "Class of the native radio input elements.",
    },
    iconClass: {
        class: "iconClass",
        description: "Class of the item icon elements.",
    },
    iconPartialClass: {
        class: "iconPartialClass",
        description:
            "Class of the icon element which fills an item partially for a fractional value.",
        properties: ["modelValue", "readonly"],
        action: (data): void => {
            data.modelValue = 3.5;
            data.readonly = true;
        },
    },
    textClass: {
        class: "textClass",
        description: "Class of the text element showing the score or the text.",
        properties: ["showScore", "showText"],
        action: (data): void => {
            data.modelValue = 3;
            data.showScore = true;
        },
    },
};
</script>

<template>
    <inspector-wrapper v-slot="props" :inspect-data="inspectData">
        <o-rating v-bind="props" aria-label="Rating" />
    </inspector-wrapper>
</template>
