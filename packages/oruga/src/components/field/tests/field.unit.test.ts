import { afterEach, describe, expect, test } from "vitest";
import { enableAutoUnmount, mount } from "@vue/test-utils";
import { h } from "vue";

import OField from "@/components/field/Field.vue";
import OInput from "@/components/input/Input.vue";

describe("OField tests", () => {
    enableAutoUnmount(afterEach);

    test("render correctly", () => {
        const wrapper = mount(OField);
        expect(!!wrapper.vm).toBeTruthy();
        expect(wrapper.exists()).toBeTruthy();
        expect(wrapper.attributes("data-oruga")).toBe("field");
        expect(wrapper.html()).toMatchSnapshot();
        expect(wrapper.classes("o-field")).toBeTruthy();
    });

    test('react accordingly when "variant" prop is changed dynamically', () => {
        const variant = "danger";
        const wrapper = mount(OField, {
            props: { variant },
            slots: { default: h(OInput) },
        });
        const input = wrapper.find('[data-oruga="input"]');
        expect(input.exists()).toBeTruthy();
        expect(input.find(".o-icon").classes()).toContain("o-icon--danger");
    });

    describe("managing message prop", () => {
        test('react accordingly when "message" prop is passed', () => {
            const message = "Some string message";
            const wrapper = mount(OField, {
                props: { message },
                slots: { default: h(OInput) },
            });
            const messageDiv = wrapper.find(".o-field__message");
            expect(messageDiv.exists()).toBeTruthy();
            expect(messageDiv.text()).toStrictEqual(message);
        });

        test('react accordingly when "messageTag" prop is passed', () => {
            const message = "Some string message";
            const messageTag = "a";
            const wrapper = mount(OField, {
                props: { message, messageTag },
                slots: { default: h(OInput) },
            });
            const messageDiv = wrapper.find(messageTag + ".o-field__message");
            expect(messageDiv.exists()).toBeTruthy();
            expect(messageDiv.text()).toStrictEqual(message);
        });

        test('react accordingly when "message" prop is changed dynamically', async () => {
            const message = "Some string message";
            const wrapper = mount(OField, {
                slots: { default: h(OInput) },
            });

            await wrapper.setProps({ message });

            const messageDiv = wrapper.find(".o-field__message");
            expect(messageDiv.exists()).toBeTruthy();
            expect(messageDiv.text()).toStrictEqual(message);
        });

        test('react accordingly when "message" is array', () => {
            const message = ["Selected option is wrong", "Option is required"];
            const wrapper = mount(OField, {
                props: { message },
                slots: { default: h(OInput) },
            });

            const messageDiv = wrapper.find(".o-field__message");
            expect(messageDiv.exists()).toBeTruthy();
            const messages = messageDiv.findAll("div");
            expect(message).toHaveLength(2);
            message.forEach((m, idx) => {
                expect(messages[idx].text()).toStrictEqual(m);
            });
        });
    });

    describe("managing group prop", () => {
        test('react accordingly when "grouped" prop is set', () => {
            const wrapper = mount(OField, {
                props: { grouped: true },
                slots: {
                    default: [
                        h(OInput),
                        '<button class="button">Button</button>',
                    ],
                },
            });

            const body = wrapper.find(".o-field__body");
            expect(body.exists()).toBeTruthy();
            const innerField = body.find(".o-field");
            expect(innerField.classes()).toContain("o-field--grouped");
        });

        test('react accordingly when "nowrap" prop is set', () => {
            const wrapper = mount(OField, {
                props: { addons: true, nowrap: true },
                slots: {
                    default: [
                        h(OInput),
                        '<button class="button">Button</button>',
                    ],
                },
            });

            const body = wrapper.find(".o-field__body");
            expect(body.exists()).toBeTruthy();
            const innerField = body.find(".o-field");
            expect(innerField.classes()).toContain("o-field--nowrap");
        });
    });

    describe("managing label prop", () => {
        test('react accordingly when "label" prop is passed', () => {
            const label = "Some label";
            const wrapper = mount(OField, {
                props: { label },
                slots: {
                    default: [
                        h(OInput),
                        '<button class="button">Button</button>',
                    ],
                },
                attachTo: document.body,
            });
            const labelDiv = wrapper.find("label");
            expect(labelDiv.exists()).toBeTruthy();
            expect(labelDiv.isVisible()).toBeTruthy();
        });
    });

    describe("managing default slot", () => {
        test("react accordingly when child is a text", () => {
            const text = "text";
            const wrapper = mount(OField, {
                slots: { default: text },
            });
            expect(wrapper.text()).toBe(text);
        });
    });

    describe("managing horizontal prop", () => {
        test('react accordingly when "grouped" prop is set', () => {
            const wrapper = mount(OField, {
                props: { grouped: true, horizontal: true },
                slots: {
                    default: [
                        h(OInput),
                        '<button class="button">Button</button>',
                    ],
                },
            });

            const body = wrapper.find(".o-field__horizontal-body");
            expect(body.exists()).toBeTruthy();
            const innerField = body.find(".o-field");
            expect(innerField.classes()).not.toContain("o-field--grouped");
        });

        test('react accordingly when "groupMultiline" prop is set', () => {
            const wrapper = mount(OField, {
                props: { groupMultiline: true, horizontal: true },
                slots: {
                    default: [
                        h(OInput),
                        '<button class="button">Button</button>',
                    ],
                },
            });

            const body = wrapper.find(".o-field__horizontal-body");
            expect(body.exists()).toBeTruthy();
            const innerField = body.find(".o-field");
            expect(innerField.classes()).not.toContain(
                "o-field--grouped-multiline",
            );
        });

        test('react accordingly when "message" prop is set', () => {
            const message = "Some string message";
            const wrapper = mount(OField, {
                props: { message, horizontal: true },
                slots: {
                    default: [
                        h(OInput),
                        '<button class="button">Button</button>',
                    ],
                },
            });

            const messages = wrapper.findAll(".o-field__message");
            expect(messages.length).toBe(1);
            expect(messages[0].text()).toBe(message);
        });
    });

    describe("accessible name of the control", () => {
        test("a control uses the label of the field", () => {
            const wrapper = mount(OField, {
                props: { label: "Name" },
                slots: { default: h(OInput) },
            });
            const label = wrapper.find("label");
            expect(wrapper.find("input").attributes("aria-labelledby")).toBe(
                label.attributes("id"),
            );
        });

        test("an own aria-label replaces the label of the field", () => {
            const wrapper = mount(OField, {
                props: { label: "Name" },
                slots: { default: h(OInput, { "aria-label": "First name" }) },
            });
            const input = wrapper.find("input");
            expect(input.attributes("aria-label")).toBe("First name");
            expect(input.attributes("aria-labelledby")).toBeUndefined();
        });

        test("an own aria-labelledby overrides the label of the field", () => {
            const wrapper = mount(OField, {
                props: { label: "Name" },
                slots: {
                    default: h(OInput, { "aria-labelledby": "other-id" }),
                },
            });
            expect(wrapper.find("input").attributes("aria-labelledby")).toBe(
                "other-id",
            );
        });

        test("whitespace aria-label falls back to the field label", () => {
            const wrapper = mount(OField, {
                props: { label: "Name" },
                slots: { default: h(OInput, { "aria-label": "   " }) },
            });
            const label = wrapper.find("label");
            const input = wrapper.find("input");
            expect(input.attributes("aria-label")).toBeUndefined();
            expect(input.attributes("aria-labelledby")).toBe(
                label.attributes("id"),
            );
        });

        test("whitespace aria-labelledby uses the field label", () => {
            const wrapper = mount(OField, {
                props: { label: "Name" },
                slots: { default: h(OInput, { "aria-labelledby": "   " }) },
            });
            const label = wrapper.find("label");
            const input = wrapper.find("input");
            expect(input.attributes("aria-label")).toBeUndefined();
            expect(input.attributes("aria-labelledby")).toBe(
                label.attributes("id"),
            );
        });

        test("padded aria-label is trimmed", () => {
            const wrapper = mount(OField, {
                props: { label: "Name" },
                slots: {
                    default: h(OInput, { "aria-label": "  First name  " }),
                },
            });
            const input = wrapper.find("input");
            expect(input.attributes("aria-label")).toBe("First name");
            expect(input.attributes("aria-labelledby")).toBeUndefined();
        });
    });
});
