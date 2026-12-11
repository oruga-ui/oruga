import { describe, test, expect, afterEach, vi } from "vitest";
import { enableAutoUnmount, mount } from "@vue/test-utils";
import { h, nextTick } from "vue";

import OField from "@/components/field/Field.vue";
import ORating from "@/components/rating/Rating.vue";

describe("ORating tests", () => {
    enableAutoUnmount(afterEach);

    test("render correctly", () => {
        const wrapper = mount(ORating, {
            props: { modelValue: 2, name: "rating" },
        });
        expect(!!wrapper.vm).toBeTruthy();
        expect(wrapper.exists()).toBeTruthy();
        expect(wrapper.attributes("data-oruga")).toBe("rating");
        expect(wrapper.html()).toMatchSnapshot();
    });

    test("render a radio group with an item for each value", () => {
        const wrapper = mount(ORating);

        const items = wrapper.find(".o-rating__items");
        expect(items.attributes("role")).toBe("radiogroup");

        const inputs = wrapper.findAll("input[type=radio]");
        expect(inputs).toHaveLength(5);
        expect(inputs.map((input) => input.attributes("value"))).toStrictEqual([
            "1",
            "2",
            "3",
            "4",
            "5",
        ]);
        expect(wrapper.findAll(".o-rating__item")).toHaveLength(5);
        expect(wrapper.findAll(".o-rating__icon")).toHaveLength(5);
        expect(wrapper.find(".o-rating__text").exists()).toBeFalsy();
    });

    test("render accordingly when has max prop", () => {
        const wrapper = mount(ORating, { props: { max: 10 } });

        expect(wrapper.findAll("input")).toHaveLength(10);
        expect(wrapper.findAll(".o-rating__item")).toHaveLength(10);
    });

    test("render accordingly when has icon props", () => {
        const wrapper = mount(ORating, {
            props: { icon: "heart", iconPack: "fas", size: "large" },
        });

        const icons = wrapper.findAll(".o-rating__icon");
        expect(icons).toHaveLength(5);
        for (const icon of icons) {
            expect(icon.find("i").classes()).toContain("fa-heart");
            expect(icon.classes("o-icon--large")).toBeTruthy();
            expect(icon.attributes("aria-hidden")).toBe("true");
        }
    });

    test("render accordingly when has size prop", () => {
        const wrapper = mount(ORating, { props: { size: "large" } });

        expect(wrapper.classes("o-rating--large")).toBeTruthy();
    });

    test("render accordingly when has variant prop", () => {
        const wrapper = mount(ORating, { props: { variant: "warning" } });

        expect(wrapper.classes("o-rating--warning")).toBeTruthy();
    });

    test("render accordingly when is disabled", () => {
        const wrapper = mount(ORating, { props: { disabled: true } });

        expect(wrapper.classes("o-rating--disabled")).toBeTruthy();
        const inputs = wrapper.findAll("input");
        expect(inputs).toHaveLength(5);
        for (const input of inputs)
            expect(input.attributes("disabled")).not.toBeUndefined();
    });

    test("check the item of the value and fill the items up to it", () => {
        const wrapper = mount(ORating, { props: { modelValue: 3 } });

        const inputs = wrapper.findAll("input");
        expect(inputs.map((input) => input.element.checked)).toStrictEqual([
            false,
            false,
            true,
            false,
            false,
        ]);

        const items = wrapper.findAll(".o-rating__item");
        expect(
            items.map((item) => item.classes("o-rating__item--active")),
        ).toStrictEqual([true, true, true, false, false]);
    });

    test("check no item without a value", () => {
        const wrapper = mount(ORating);

        const inputs = wrapper.findAll("input");
        expect(inputs.some((input) => input.element.checked)).toBeFalsy();
        expect(wrapper.findAll(".o-rating__item--active")).toHaveLength(0);
    });

    test("restrict the displayed value to the number of items", async () => {
        const wrapper = mount(ORating, { props: { modelValue: 8 } });
        expect(wrapper.findAll(".o-rating__item--active")).toHaveLength(5);

        await wrapper.setProps({ modelValue: -2 });
        expect(wrapper.findAll(".o-rating__item--active")).toHaveLength(0);
    });

    describe("verify events", () => {
        test("select a rating when an item is changed", async () => {
            const wrapper = mount(ORating, {
                props: {
                    modelValue: 2,
                    "onUpdate:modelValue": (modelValue) =>
                        wrapper.setProps({ modelValue }),
                },
            });

            const inputs = wrapper.findAll("input");
            await inputs[3].setValue(true);

            expect(wrapper.emitted("update:modelValue")).toStrictEqual([[4]]);
            expect(wrapper.emitted("change")).toStrictEqual([[4]]);
            expect(wrapper.vm.value).toBe(4);
            expect(inputs[3].element.checked).toBeTruthy();
            expect(wrapper.findAll(".o-rating__item--active")).toHaveLength(4);
        });

        test("keep the rating when the checked item is clicked again", async () => {
            const wrapper = mount(ORating, { props: { modelValue: 3 } });

            await wrapper.findAll("input")[2].trigger("click");

            expect(wrapper.emitted("update:modelValue")).toBeUndefined();
            expect(wrapper.emitted("change")).toBeUndefined();
        });

        test("reset the rating when the checked item is clicked again and clearable", async () => {
            const wrapper = mount(ORating, {
                props: {
                    modelValue: 3,
                    clearable: true,
                    "onUpdate:modelValue": (modelValue) =>
                        wrapper.setProps({ modelValue }),
                },
            });

            const inputs = wrapper.findAll("input");
            const items = wrapper.findAll(".o-rating__item");
            await items[2].trigger("pointerenter");
            await inputs[2].trigger("click");

            expect(wrapper.emitted("update:modelValue")).toStrictEqual([[0]]);
            expect(wrapper.emitted("change")).toStrictEqual([[0]]);
            expect(inputs.some((input) => input.element.checked)).toBeFalsy();
            // the item under the pointer is not previewed anymore
            expect(wrapper.findAll(".o-rating__item--active")).toHaveLength(0);
        });

        test("reset the rating when space is pressed on the checked item and clearable", async () => {
            const wrapper = mount(ORating, {
                props: { modelValue: 3, clearable: true },
            });

            const inputs = wrapper.findAll("input");
            await inputs[1].trigger("keydown", { key: " " });
            expect(wrapper.emitted("update:modelValue")).toBeUndefined();

            await inputs[2].trigger("keydown", { key: " " });
            expect(wrapper.emitted("update:modelValue")).toStrictEqual([[0]]);
            expect(wrapper.emitted("change")).toStrictEqual([[0]]);
        });

        test("keep the rating when space is pressed on the checked item", async () => {
            const wrapper = mount(ORating, { props: { modelValue: 3 } });

            await wrapper.findAll("input")[2].trigger("keydown", { key: " " });
            expect(wrapper.emitted("update:modelValue")).toBeUndefined();
        });

        test("do not reset the rating when another item is clicked and clearable", async () => {
            const wrapper = mount(ORating, {
                props: { modelValue: 3, clearable: true },
            });

            await wrapper.findAll("input")[1].trigger("click");

            expect(wrapper.emitted("update:modelValue")).toBeUndefined();
        });

        test("preview the hovered item", async () => {
            const wrapper = mount(ORating, {
                props: { modelValue: 2, showScore: true },
            });

            const items = wrapper.findAll(".o-rating__item");
            await items[3].trigger("pointerenter");
            expect(wrapper.findAll(".o-rating__item--active")).toHaveLength(4);
            expect(wrapper.find(".o-rating__text").text()).toBe("4");

            await wrapper.find(".o-rating__items").trigger("pointerleave");
            expect(wrapper.findAll(".o-rating__item--active")).toHaveLength(2);
            expect(wrapper.find(".o-rating__text").text()).toBe("2");
            expect(wrapper.emitted("update:modelValue")).toBeUndefined();
        });

        test("do not preview the hovered item when disabled", async () => {
            const wrapper = mount(ORating, {
                props: { modelValue: 2, disabled: true },
            });

            await wrapper.findAll(".o-rating__item")[3].trigger("pointerenter");
            expect(wrapper.findAll(".o-rating__item--active")).toHaveLength(2);
        });

        test("emit focus and blur only when the focus enters or leaves the rating", async () => {
            const wrapper = mount(ORating, { attachTo: document.body });

            const items = wrapper.find(".o-rating__items");
            const inputs = wrapper.findAll("input");

            await items.trigger("focusin", { relatedTarget: null });
            expect(wrapper.emitted("focus")).toHaveLength(1);

            await items.trigger("focusout", {
                relatedTarget: inputs[1].element,
            });
            await items.trigger("focusin", {
                relatedTarget: inputs[0].element,
            });
            expect(wrapper.emitted("blur")).toBeUndefined();
            expect(wrapper.emitted("focus")).toHaveLength(1);

            await items.trigger("focusout", { relatedTarget: document.body });
            expect(wrapper.emitted("blur")).toHaveLength(1);
        });

        test("focus the checked item when method focus() is called", async () => {
            const wrapper = mount(ORating, {
                props: { modelValue: 3 },
                attachTo: document.body,
            });

            wrapper.vm.focus();
            await nextTick();
            expect(document.activeElement).toBe(
                wrapper.findAll("input")[2].element,
            );
        });

        test("focus the first item when method focus() is called without a value", async () => {
            const wrapper = mount(ORating, { attachTo: document.body });

            const dummyFocus = vi.fn();
            wrapper.findAll("input")[0].element.focus = dummyFocus;

            wrapper.vm.focus();
            await nextTick();
            expect(dummyFocus).toHaveBeenCalled();
        });
    });

    describe("read-only", () => {
        test("render an image without inputs", () => {
            const wrapper = mount(ORating, {
                props: { modelValue: 3, readonly: true },
            });

            expect(wrapper.classes("o-rating--readonly")).toBeTruthy();
            expect(wrapper.find("input").exists()).toBeFalsy();
            expect(wrapper.find("label").exists()).toBeFalsy();

            const items = wrapper.find(".o-rating__items");
            expect(items.attributes("role")).toBe("img");
            expect(items.attributes("aria-label")).toBe("3 of 5");
            expect(wrapper.findAll(".o-rating__item--active")).toHaveLength(3);
        });

        test("fill an item partially for a fractional value", () => {
            const wrapper = mount(ORating, {
                props: { modelValue: 3.6, readonly: true },
            });

            const items = wrapper.findAll(".o-rating__item");
            expect(
                items.map((item) => item.classes("o-rating__item--active")),
            ).toStrictEqual([true, true, true, false, false]);

            const partial = wrapper.findAll(".o-rating__icon--partial");
            expect(partial).toHaveLength(1);
            expect(items[3].find(".o-rating__icon--partial").exists()).toBe(
                true,
            );
            expect(partial[0].classes("o-rating__icon")).toBeTruthy();
            expect(partial[0].attributes("style")).toContain("width: 60%");
            expect(
                wrapper.find(".o-rating__items").attributes("aria-label"),
            ).toBe("3.6 of 5");
        });

        test("do not fill an item partially for an integer value", () => {
            const wrapper = mount(ORating, {
                props: { modelValue: 4, readonly: true },
            });

            expect(wrapper.find(".o-rating__icon--partial").exists()).toBe(
                false,
            );
        });

        test("do not preview the hovered item", async () => {
            const wrapper = mount(ORating, {
                props: { modelValue: 2.5, readonly: true },
            });

            await wrapper.findAll(".o-rating__item")[4].trigger("pointerenter");
            expect(wrapper.findAll(".o-rating__item--active")).toHaveLength(2);
            expect(wrapper.find(".o-rating__icon--partial").exists()).toBe(
                true,
            );
        });

        test("render accordingly when has ariaReadonlyLabel prop", async () => {
            const wrapper = mount(ORating, {
                props: {
                    modelValue: 4.5,
                    max: 10,
                    readonly: true,
                    locale: "de-DE",
                    ariaReadonlyLabel: "Rated {value} out of {max}",
                },
            });

            const items = wrapper.find(".o-rating__items");
            expect(items.attributes("aria-label")).toBe("Rated 4,5 out of 10");

            await wrapper.setProps({
                ariaReadonlyLabel: (value) => `${value} stars`,
            });
            expect(items.attributes("aria-label")).toBe("4,5 stars");
        });

        test("an own aria-label replaces the read-only label", () => {
            const wrapper = mount(ORating, {
                props: { modelValue: 4, readonly: true },
                attrs: { "aria-label": "Average rating: 4 stars" },
            });

            expect(
                wrapper.find(".o-rating__items").attributes("aria-label"),
            ).toBe("Average rating: 4 stars");
        });
    });

    describe("item labels", () => {
        test("name the items by their value", () => {
            const wrapper = mount(ORating);

            const labels = wrapper
                .findAll("input")
                .map((input) => input.attributes("aria-label"));
            expect(labels).toStrictEqual(["1", "2", "3", "4", "5"]);
        });

        test("name the items by their texts", () => {
            const wrapper = mount(ORating, {
                props: { texts: ["Bad", "Okay", "Good"], max: 4 },
            });

            const labels = wrapper
                .findAll("input")
                .map((input) => input.attributes("aria-label"));
            expect(labels).toStrictEqual(["Bad", "Okay", "Good", "4"]);
        });

        test("render accordingly when has ariaItemLabel prop", async () => {
            const wrapper = mount(ORating, {
                props: { max: 3, ariaItemLabel: "{value} stars" },
            });

            const labels = (): (string | undefined)[] =>
                wrapper
                    .findAll("input")
                    .map((input) => input.attributes("aria-label"));
            expect(labels()).toStrictEqual(["1 stars", "2 stars", "3 stars"]);

            await wrapper.setProps({
                ariaItemLabel: (value) =>
                    value === "1" ? "1 star" : `${value} stars`,
            });
            expect(labels()).toStrictEqual(["1 star", "2 stars", "3 stars"]);

            // the texts take precedence over the label
            await wrapper.setProps({ texts: ["Bad"] });
            expect(labels()).toStrictEqual(["Bad", "2 stars", "3 stars"]);
        });
    });

    describe("text", () => {
        test("render the score when has showScore prop", async () => {
            const wrapper = mount(ORating, {
                props: { modelValue: 3, showScore: true },
            });

            expect(wrapper.find(".o-rating__text").text()).toBe("3");

            await wrapper.setProps({ modelValue: 0 });
            expect(wrapper.find(".o-rating__text").exists()).toBeFalsy();
        });

        test("format the score with the locale", () => {
            const wrapper = mount(ORating, {
                props: {
                    modelValue: 3.5,
                    readonly: true,
                    showScore: true,
                    locale: "de-DE",
                },
            });

            expect(wrapper.find(".o-rating__text").text()).toBe("3,5");
        });

        test("render the text of the value when has showText prop", async () => {
            const wrapper = mount(ORating, {
                props: {
                    modelValue: 2,
                    showText: true,
                    texts: ["Bad", "Okay", "Good"],
                    max: 3,
                },
            });

            expect(wrapper.find(".o-rating__text").text()).toBe("Okay");

            await wrapper.findAll(".o-rating__item")[2].trigger("pointerenter");
            expect(wrapper.find(".o-rating__text").text()).toBe("Good");

            await wrapper.setProps({ modelValue: 0 });
            await wrapper.find(".o-rating__items").trigger("pointerleave");
            expect(wrapper.find(".o-rating__text").exists()).toBeFalsy();
        });

        test("render the default slot with the value and text", () => {
            const wrapper = mount(ORating, {
                props: { modelValue: 4.3, readonly: true, showScore: true },
                slots: {
                    default: (props) =>
                        `${props.value} - ${props.text} (128 reviews)`,
                },
            });

            const text = wrapper.find(".o-rating__text");
            expect(text.text()).toBe("4.3 - 4.3 (128 reviews)");
            // the text is not part of the read-only image
            expect(
                wrapper.find(".o-rating__items").element.contains(text.element),
            ).toBeFalsy();
        });
    });

    describe("attributes", () => {
        test("bind the attributes to the matching elements", () => {
            const wrapper = mount(ORating, {
                attrs: {
                    class: "custom-class",
                    style: "color: red;",
                    "data-test": "rating",
                    "aria-label": "Rating",
                    required: true,
                    form: "my-form",
                },
            });

            expect(wrapper.classes("custom-class")).toBeTruthy();
            expect(wrapper.attributes("style")).toBe("color: red;");
            expect(wrapper.attributes("data-test")).toBe("rating");
            expect(wrapper.attributes("aria-label")).toBeUndefined();

            const items = wrapper.find(".o-rating__items");
            expect(items.attributes("aria-label")).toBe("Rating");
            expect(items.attributes("required")).toBeUndefined();
            expect(items.attributes("class")).toBe("o-rating__items");

            for (const input of wrapper.findAll("input")) {
                expect(input.attributes("required")).not.toBeUndefined();
                expect(input.attributes("form")).toBe("my-form");
                expect(input.attributes("aria-label")).not.toBe("Rating");
            }
        });

        test("group the inputs by a unique name", () => {
            const wrapper = mount({
                render: () => [h(ORating), h(ORating)],
            });

            const [rating1, rating2] = wrapper.findAllComponents(ORating);
            const names1 = rating1
                .findAll("input")
                .map((input) => input.attributes("name"));
            const name2 = rating2.find("input").attributes("name");

            expect(names1[0]).toBeTruthy();
            expect(new Set(names1).size).toBe(1);
            expect(name2).toBeTruthy();
            expect(name2).not.toBe(names1[0]);
        });

        test("render accordingly when has name prop", () => {
            const wrapper = mount(ORating, { props: { name: "quality" } });

            for (const input of wrapper.findAll("input"))
                expect(input.attributes("name")).toBe("quality");
        });
    });

    describe("within a field", () => {
        test("the field label names the radio group", () => {
            const wrapper = mount(OField, {
                props: { label: "Quality" },
                slots: { default: () => h(ORating) },
            });

            const labelId = wrapper.find(".o-field__label").attributes("id");
            expect(labelId).toBeTruthy();
            expect(
                wrapper.find(".o-rating__items").attributes("aria-labelledby"),
            ).toBe(labelId);
            // the field label does not select an item when clicked
            expect(
                wrapper.find(".o-field__label").attributes("for"),
            ).toBeUndefined();
        });

        test("an own aria-label replaces the field label", () => {
            const wrapper = mount(OField, {
                props: { label: "Quality" },
                slots: {
                    default: () => h(ORating, { "aria-label": "Own name" }),
                },
            });

            const items = wrapper.find(".o-rating__items");
            expect(items.attributes("aria-label")).toBe("Own name");
            expect(items.attributes("aria-labelledby")).toBeUndefined();
        });

        test("the field label and the value name a read-only rating", () => {
            const wrapper = mount(OField, {
                props: { label: "Average rating" },
                slots: {
                    default: () =>
                        h(ORating, { modelValue: 3.5, readonly: true }),
                },
            });

            const labelId = wrapper.find(".o-field__label").attributes("id");
            const items = wrapper.find(".o-rating__items");
            const itemsId = items.attributes("id");
            expect(itemsId).toBeTruthy();
            expect(items.attributes("aria-labelledby")).toBe(
                `${labelId} ${itemsId}`,
            );
            expect(items.attributes("aria-label")).toBe("3.5 of 5");
        });

        test("an own id is referenced by the name of a read-only rating", () => {
            const wrapper = mount(OField, {
                props: { label: "Average rating" },
                slots: {
                    default: () =>
                        h(ORating, {
                            modelValue: 3,
                            readonly: true,
                            id: "my-rating",
                        }),
                },
            });

            const labelId = wrapper.find(".o-field__label").attributes("id");
            const items = wrapper.find(".o-rating__items");
            expect(items.attributes("id")).toBe("my-rating");
            expect(items.attributes("aria-labelledby")).toBe(
                `${labelId} my-rating`,
            );
        });

        test("an own aria-label replaces the field label of a read-only rating", () => {
            const wrapper = mount(OField, {
                props: { label: "Average rating" },
                slots: {
                    default: () =>
                        h(ORating, {
                            modelValue: 3,
                            readonly: true,
                            "aria-label": "Own name",
                        }),
                },
            });

            const items = wrapper.find(".o-rating__items");
            expect(items.attributes("aria-label")).toBe("Own name");
            expect(items.attributes("aria-labelledby")).toBeUndefined();
        });

        test("the field message describes the radio group", () => {
            const wrapper = mount(OField, {
                props: {
                    label: "Quality",
                    message: "Please rate",
                    variant: "danger",
                },
                slots: { default: () => h(ORating) },
            });

            const messageId = wrapper
                .find(".o-field__message")
                .attributes("id");
            const items = wrapper.find(".o-rating__items");
            expect(items.attributes("aria-describedby")).toBe(messageId);
            expect(items.attributes("aria-invalid")).toBe("true");
        });

        test("set the field focused when the focus enters the rating", async () => {
            const wrapper = mount(OField, {
                props: { label: "Quality" },
                slots: { default: () => h(ORating) },
            });

            const items = wrapper.find(".o-rating__items");
            await items.trigger("focusin", { relatedTarget: null });
            expect(wrapper.classes("o-field--focused")).toBeTruthy();

            await items.trigger("focusout", { relatedTarget: null });
            expect(wrapper.classes("o-field--focused")).toBeFalsy();
        });
    });
});
