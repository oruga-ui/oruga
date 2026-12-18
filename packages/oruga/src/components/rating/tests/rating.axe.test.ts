import { afterEach, describe, expect, test } from "vitest";
import { enableAutoUnmount, mount } from "@vue/test-utils";
import { axe } from "jest-axe";
import { h, nextTick } from "vue";

import OField from "@/components/field/Field.vue";
import ORating from "../Rating.vue";
import type { RatingProps, RatingNativeProps } from "../props";

describe("ORating a11y tests", () => {
    enableAutoUnmount(afterEach);

    const a11yCases: {
        title: string;
        props?: RatingProps & RatingNativeProps;
    }[] = [
        {
            title: "axe rating - base case",
            props: { "aria-label": "Rating" },
        },
        {
            title: "axe rating - value case",
            props: { "aria-label": "Rating", modelValue: 3 },
        },
        {
            title: "axe rating - max case",
            props: { "aria-label": "Rating", modelValue: 7, max: 10 },
        },
        {
            title: "axe rating - variant case",
            props: { "aria-label": "Rating", variant: "warning" },
        },
        {
            title: "axe rating - size case",
            props: { "aria-label": "Rating", size: "large" },
        },
        {
            title: "axe rating - required case",
            props: { "aria-label": "Rating", required: true },
        },
        {
            title: "axe rating - disabled case",
            props: { "aria-label": "Rating", modelValue: 2, disabled: true },
        },
        {
            title: "axe rating - score case",
            props: { "aria-label": "Rating", modelValue: 4, showScore: true },
        },
        {
            title: "axe rating - texts case",
            props: {
                "aria-label": "Rating",
                modelValue: 2,
                showText: true,
                texts: ["Bad", "Okay", "Good"],
                max: 3,
            },
        },
        {
            title: "axe rating - readonly case",
            props: { modelValue: 3.5, readonly: true, showScore: true },
        },
    ];

    test.each(a11yCases)("$title", async ({ props }) => {
        const wrapper = mount(ORating, {
            props: { ...props },
            attachTo: document.body,
        });
        await nextTick(); // await child items got rendered

        expect(await axe(wrapper.element)).toHaveNoViolations();
    });

    test("axe rating - readonly field case", async () => {
        const wrapper = mount(OField, {
            props: { label: "Average rating" },
            slots: {
                default: () => h(ORating, { modelValue: 3.5, readonly: true }),
            },
            attachTo: document.body,
        });
        await nextTick(); // await child items got rendered

        expect(await axe(wrapper.element)).toHaveNoViolations();
    });

    test("axe rating - field case", async () => {
        const wrapper = mount(OField, {
            props: { label: "Quality", message: "Rate the quality" },
            slots: { default: () => h(ORating, { modelValue: 3 }) },
            attachTo: document.body,
        });
        await nextTick(); // await child items got rendered

        expect(await axe(wrapper.element)).toHaveNoViolations();
    });
});
