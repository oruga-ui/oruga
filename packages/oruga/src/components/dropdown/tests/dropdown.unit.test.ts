import { describe, test, expect, vi, afterEach } from "vitest";
import { enableAutoUnmount, mount } from "@vue/test-utils";
import { nextTick, type ComponentPublicInstance } from "vue";
import { setTimeout } from "timers/promises";

import type { OptionsProp } from "@/composables";
import type { DropdownItemProps, DropdownOptions } from "../props";

import OButton from "@/components/button/Button.vue";
import ODropdown from "@/components/dropdown/Dropdown.vue";
import ODropdownItem from "@/components/dropdown/DropdownItem.vue";

describe("ODropdown tests", () => {
    const options: DropdownOptions<number> = [
        { label: "Item 1", value: 1 },
        { label: "Item 2", value: 2, icon: "home" },
        { label: "Item 3", value: 3 },
    ];
    const simpleOptions: OptionsProp = ["A", "B", "C"];

    enableAutoUnmount(afterEach);

    test("render correctly with options", async () => {
        const wrapper = mount(ODropdown, {
            props: { options, label: "Some Trigger Label" },
        });
        await setTimeout(); // await dropdown items rendered

        expect(!!wrapper.vm).toBeTruthy();
        expect(wrapper.exists()).toBeTruthy();
        expect(wrapper.attributes("data-oruga")).toBe("dropdown");
        expect(wrapper.html()).toMatchSnapshot();
        expect(wrapper.classes("o-dropdown")).toBeTruthy();

        const items = wrapper.findAllComponents(ODropdownItem);
        expect(items.length).toBe(options.length);
        options.forEach((option, idx) => {
            expect(items[idx].attributes("data-oruga")).toBe("dropdown-item");
            expect(items[idx].classes("o-dropdown__item")).toBeTruthy();
            expect(items[idx].text()).toBe(option.label);
        });
    });

    test("render correctly with items", async () => {
        const component = {
            components: { ODropdown, ODropdownItem },
            props: ["options"],
            template: `<o-dropdown>
                <template #trigger="{ active }">
                    <button :class="{ active }">Component Trigger Label</button>
                </template>

                <o-dropdown-item
                    v-for="el in options"
                    :key=" el"
                    :value="el">
                    {{ el }}
                </o-dropdown-item>
            </o-dropdown>`,
        };

        const wrapper = mount(component, {
            props: { options: simpleOptions, selectable: true },
        });
        await setTimeout(); // await dropdown items rendered

        expect(!!wrapper.vm).toBeTruthy();
        expect(wrapper.exists()).toBeTruthy();
        expect(wrapper.attributes("data-oruga")).toBe("dropdown");
        expect(wrapper.html()).toMatchSnapshot();
        expect(wrapper.classes("o-dropdown")).toBeTruthy();

        const items = wrapper.findAllComponents(ODropdownItem);
        expect(items.length).toBe(options.length);
        simpleOptions.forEach((option, idx) => {
            expect(items[idx].attributes("data-oruga")).toBe("dropdown-item");
            expect(items[idx].classes("o-dropdown__item")).toBeTruthy();
            expect(items[idx].text()).toBe(option);
        });
    });

    test("has configurable menu tag", () => {
        const wrapper = mount(ODropdown, { props: { menuTag: "ul" } });
        expect(wrapper.find("ul.o-dropdown__menu").exists()).toBeTruthy();
    });

    test("has configurable trigger tag", () => {
        const wrapper = mount(ODropdown, { props: { triggerTag: "a" } });
        expect(wrapper.find("a.o-dropdown__trigger").exists()).toBeTruthy();
    });

    test("reset events before destroy", async () => {
        const windowDummyListener = vi.fn();
        window.removeEventListener = windowDummyListener;

        const wrapper = mount(ODropdown, {
            props: { active: true, closeOnOutside: true, closeOnScroll: true },
        });
        await setTimeout(); // await event handler get set

        wrapper.unmount();

        expect(windowDummyListener).toHaveBeenCalledTimes(2);

        // remove click outside listener
        expect(windowDummyListener).toHaveBeenCalledWith(
            "click",
            expect.any(Function),
            expect.any(Object),
        );
        // remove scroll listener
        expect(windowDummyListener).toHaveBeenCalledWith(
            "scroll",
            expect.any(Function),
            expect.any(Object),
        );
    });

    describe("verify trigger", () => {
        test("render trigger slot correctly", () => {
            const triggerHTML = '<button class="trigger">trigger</button>';
            const wrapper = mount(ODropdown, {
                props: { options: simpleOptions },
                slots: {
                    trigger: triggerHTML,
                },
            });
            const trigger = wrapper.find(".trigger");
            expect(trigger.classes("trigger")).toBeTruthy();
            expect(trigger.text()).toBe("trigger");
        });

        test("render trigger label correctly", () => {
            const triggerLabel = "MyTriggerLabel";
            const wrapper = mount(ODropdown, {
                props: { options: simpleOptions, label: triggerLabel },
            });
            const trigger = wrapper.find(".o-dropdown__trigger");
            expect(trigger.exists()).toBeTruthy();
            expect(trigger.text()).contain(triggerLabel);
        });
    });

    describe("verify interactions", () => {
        test("react accordingly when clicking item", async () => {
            const wrapper = mount(ODropdown, {
                props: { options: simpleOptions, active: true },
                attachTo: document.body,
            });
            await setTimeout(); // await popover open

            expect(wrapper.classes("o-dropdown--active")).toBeTruthy();

            const menu = wrapper.find(".o-dropdown__menu");
            expect(menu.exists()).toBeTruthy();
            expect(menu.isVisible()).toBeTruthy();

            const items = wrapper.findAll(".o-dropdown__item");
            expect(items.length).toBe(simpleOptions.length);

            await items[1].trigger("click");

            const dropdown = wrapper.findComponent<ComponentPublicInstance>(
                '[data-oruga="dropdown"]',
            );
            expect(dropdown.emitted("select")).toHaveLength(1);
            expect(dropdown.emitted("select")?.[0][0]).toBe(simpleOptions[1]);
            expect(dropdown.emitted("close")).toHaveLength(1);

            expect(wrapper.classes("o-dropdown--active")).toBeFalsy();
            expect(menu.isVisible()).toBeFalsy();
        });

        test("react accordingly when clicking outside", async () => {
            const wrapper = mount(ODropdown, {
                props: { active: true },
                attachTo: document.body,
            });
            await setTimeout(); // await popover open

            const menu = wrapper.find(".o-dropdown__menu");

            expect(wrapper.classes("o-dropdown--active")).toBeTruthy();
            expect(menu.isVisible()).toBeTruthy();

            // click outside
            window.dispatchEvent(new Event("click"));
            await nextTick(); // await dom update

            // check dropdown closed
            const activeEmits = wrapper.emitted("update:active");
            expect(activeEmits).toHaveLength(1);
            expect(activeEmits?.[0][0]).toBeFalsy();
            expect(wrapper.emitted("close")).toHaveLength(1);
            expect(wrapper.classes("o-dropdown--active")).toBeFalsy();
            expect(menu.isVisible()).toBeFalsy();
        });

        test("react accordingly when clicking outside with closeable false", async () => {
            const wrapper = mount(ODropdown, {
                props: { active: true, closeOnOutside: false },
                attachTo: document.body,
            });
            await setTimeout(); // await popover open

            const menu = wrapper.find(".o-dropdown__menu");

            expect(wrapper.classes("o-dropdown--active")).toBeTruthy();
            expect(menu.isVisible()).toBeTruthy();

            // click outside
            window.dispatchEvent(new Event("click"));
            await nextTick(); // await dom update

            // check dropdown closed
            expect(wrapper.emitted("update:active")).toBeUndefined();
            expect(wrapper.emitted("close")).toBeUndefined();
            expect(wrapper.classes("o-dropdown--active")).toBeTruthy();
            expect(menu.isVisible()).toBeTruthy();
        });

        test("react accordingly when clicking trigger", async () => {
            const wrapper = mount(ODropdown, {
                props: { options: simpleOptions, label: "Trigger" },
                attachTo: document.body,
            });

            const menu = wrapper.find(".o-dropdown__menu");
            const trigger = wrapper.find(".o-dropdown__trigger");

            expect(wrapper.classes("o-dropdown--active")).toBeFalsy();
            expect(menu.isVisible()).toBeFalsy();

            // open on trigger click
            await trigger.trigger("click");
            await setTimeout(); // await popover open

            expect(wrapper.classes("o-dropdown--active")).toBeTruthy();
            expect(menu.isVisible()).toBeTruthy();

            // close on trigger click
            await trigger.trigger("click");
            expect(wrapper.classes("o-dropdown--active")).toBeFalsy();
            expect(menu.isVisible()).toBeFalsy();
        });

        test("react accordingly when clicking trigger with disabled", async () => {
            const wrapper = mount(ODropdown, {
                props: { options: simpleOptions, disabled: true },
                attachTo: document.body,
            });
            const menu = wrapper.find(".o-dropdown__menu");
            const trigger = wrapper.find(".o-dropdown__trigger");

            expect(wrapper.classes("o-dropdown--active")).toBeFalsy();
            expect(menu.isVisible()).toBeFalsy();

            await trigger.trigger("click");

            expect(wrapper.classes("o-dropdown--active")).toBeFalsy();
            expect(menu.isVisible()).toBeFalsy();
        });

        test("react accordingly when pressing escape", async () => {
            const wrapper = mount(ODropdown, {
                props: { active: true },
                attachTo: document.body,
            });
            await setTimeout(); // await popover open

            expect(wrapper.classes("o-dropdown--active")).toBeTruthy();

            const trigger = wrapper.find(".o-dropdown__trigger");
            expect(trigger.exists()).toBeTruthy();
            const menu = wrapper.find(".o-dropdown__menu");
            expect(menu.exists()).toBeTruthy();
            expect(menu.isVisible()).toBeTruthy();

            // emit escape clicked event
            await trigger.trigger("keydown", { key: "Escape" });
            await nextTick(); // await dom update

            expect(wrapper.classes("o-dropdown--active")).toBeFalsy();
            expect(menu.isVisible()).toBeFalsy();
        });

        test("react accordingly when pressing escape with closeable", async () => {
            const wrapper = mount(ODropdown, {
                props: { active: true, closeable: false },
            });
            await setTimeout(); // await popover open

            const menu = wrapper.find(".o-dropdown__menu");

            expect(wrapper.classes("o-dropdown--active")).toBeTruthy();
            expect(menu.isVisible()).toBeTruthy();

            document.dispatchEvent(
                new KeyboardEvent("keyup", { key: "Escape" }),
            );
            await nextTick(); // await dom update

            expect(wrapper.classes("o-dropdown--active")).toBeTruthy();
            expect(menu.isVisible()).toBeTruthy();
        });

        test("react accordingly when trigger open in click", async () => {
            const wrapper = mount(ODropdown, {
                props: { openOnClick: true },
                attachTo: document.body,
            });

            const trigger = wrapper.find(".o-dropdown__trigger");
            await trigger.trigger("pointerenter");
            expect(wrapper.find(".o-dropdown__menu").isVisible()).toBeFalsy();

            await trigger.trigger("click");
            await setTimeout(); // await popover open
            expect(wrapper.find(".o-dropdown__menu").isVisible()).toBeTruthy();
        });

        test("react accordingly when trigger open on hover", async () => {
            const wrapper = mount(ODropdown, {
                props: { openOnHover: true },
                attachTo: document.body,
            });
            const trigger = wrapper.find(".o-dropdown__trigger");
            await trigger.trigger("pointerenter");
            await setTimeout(); // await popover open
            expect(wrapper.find(".o-dropdown__menu").isVisible()).toBeTruthy();
        });

        test("react accordingly when trigger open on contextmenu", async () => {
            const wrapper = mount(ODropdown, {
                props: { openOnContextmenu: true },
                attachTo: document.body,
            });
            const trigger = wrapper.find(".o-dropdown__trigger");
            await trigger.trigger("contextmenu");
            await setTimeout(); // await popover open
            expect(wrapper.find(".o-dropdown__menu").isVisible()).toBeTruthy();
        });

        test("react accordingly when page scolling", async () => {
            const wrapper = mount(ODropdown, {
                props: { active: true, closeOnScroll: true },
                attachTo: document.body,
            });
            await setTimeout(); // await popover open

            const menu = wrapper.find(".o-dropdown__menu");

            expect(wrapper.classes("o-dropdown--active")).toBeTruthy();
            expect(menu.isVisible()).toBeTruthy();

            // do scroll
            window.dispatchEvent(
                new CustomEvent("scroll", { detail: "anything" }),
            );
            await nextTick(); // await dom update

            // check dropdown closed
            const activeEmits = wrapper.emitted("update:active");
            expect(activeEmits).toHaveLength(1);
            expect(activeEmits?.[0][0]).toBeFalsy();
            expect(wrapper.emitted("close")).toHaveLength(1);
            expect(wrapper.classes("o-dropdown--active")).toBeFalsy();
            expect(menu.isVisible()).toBeFalsy();
        });
    });

    describe("verify teleport", () => {
        test("react accordingly when using teleport to body", () => {
            const wrapper = mount(ODropdown, { props: { teleport: true } });

            expect(wrapper.classes("o-dropdown--teleport")).toBeTruthy();
            expect(wrapper.find(".o-dropdown__menu").exists()).toBeFalsy();

            const menu = document.getElementsByClassName("o-dropdown__menu");
            expect(menu).toHaveLength(1);
        });

        test("react accordingly when using teleport with element", () => {
            const wrapperDiv = document.createElement("div");
            const wrapperClass = "test-teleport-wrapper";
            wrapperDiv.className = wrapperClass;
            document.body.appendChild(wrapperDiv);

            const wrapper = mount(ODropdown, {
                props: { teleport: wrapperDiv },
            });

            expect(wrapper.classes("o-dropdown--teleport")).toBeTruthy();
            expect(wrapper.find(".o-dropdown__menu").exists()).toBeFalsy();

            const menu = wrapperDiv.getElementsByClassName("o-dropdown__menu");
            expect(menu).toHaveLength(1);
        });
    });

    describe("verify selectable", () => {
        test("react accordingly when new item is selected", async () => {
            const wrapper = mount(ODropdown, {
                props: {
                    active: true,
                    options,
                    modelValue: options[0].value,
                    selectable: true,
                },
            });
            await setTimeout(); // await popover open

            const items = wrapper.findAll(".o-dropdown__item");
            expect(items.length).toBe(options.length);
            expect(items[0].classes("o-dropdown__item--active")).toBeTruthy();
            expect(items[1].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[2].classes("o-dropdown__item--active")).toBeFalsy();

            await items[2].trigger("click");

            expect(items[0].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[1].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[2].classes("o-dropdown__item--active")).toBeTruthy();

            const dropdown = wrapper.findComponent<ComponentPublicInstance>(
                '[data-oruga="dropdown"]',
            );
            expect(dropdown.emitted("update:modelValue")).toHaveLength(1);
            expect(dropdown.emitted("select")).toHaveLength(1);
            expect(dropdown.emitted("select")?.[0][0]).toBe(options[2].value);
            expect(dropdown.emitted("close")).toHaveLength(1);
        });

        test("react accordingly when same item is selected", async () => {
            const wrapper = mount(ODropdown, {
                props: {
                    active: true,
                    options,
                    modelValue: options[0].value,
                    selectable: true,
                },
            });
            await setTimeout(); // await popover open

            const items = wrapper.findAll(".o-dropdown__item");
            expect(items.length).toBe(options.length);
            expect(items[0].classes("o-dropdown__item--active")).toBeTruthy();
            expect(items[1].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[2].classes("o-dropdown__item--active")).toBeFalsy();

            await items[0].trigger("click");

            expect(items[0].classes("o-dropdown__item--active")).toBeTruthy();
            expect(items[1].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[2].classes("o-dropdown__item--active")).toBeFalsy();

            const dropdown = wrapper.findComponent<ComponentPublicInstance>(
                '[data-oruga="dropdown"]',
            );
            expect(dropdown.emitted("update:modelValue")).toBeUndefined();
            expect(dropdown.emitted("select")).toHaveLength(1);
            expect(dropdown.emitted("select")?.[0][0]).toBe(options[0].value);
            expect(dropdown.emitted("close")).toHaveLength(1);
        });

        test("react accordingly when an item is selected with multiple prop", async () => {
            const wrapper = mount(ODropdown, {
                props: {
                    active: true,
                    options,
                    selectable: true,
                    multiple: true,
                    keepOpen: true,
                },
                attachTo: document.body,
            });
            await setTimeout(); // await popover open

            expect(wrapper.classes("o-dropdown--active")).toBeTruthy();

            const menu = wrapper.find(".o-dropdown__menu");
            expect(menu.exists()).toBeTruthy();
            expect(menu.isVisible()).toBeTruthy();

            const items = wrapper.findAll(".o-dropdown__item");
            expect(items.length).toBe(options.length);
            expect(items[0].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[1].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[2].classes("o-dropdown__item--active")).toBeFalsy();

            await items[0].trigger("click");

            expect(items[0].classes("o-dropdown__item--active")).toBeTruthy();
            expect(items[1].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[2].classes("o-dropdown__item--active")).toBeFalsy();
            expect(menu.isVisible()).toBeTruthy();

            const dropdown = wrapper.findComponent<ComponentPublicInstance>(
                '[data-oruga="dropdown"]',
            );
            expect(dropdown.emitted("select")).toHaveLength(1);
            expect(dropdown.emitted("select")?.[0]).toContain(options[0].value);
            expect(dropdown.emitted("update:modelValue")).toHaveLength(1);
            expect(dropdown.emitted("update:modelValue")?.[0][0]).toHaveLength(
                1,
            );
            expect(dropdown.emitted("update:modelValue")?.[0][0]).toContain(
                options[0].value,
            );
            expect(dropdown.emitted("close")).toBeUndefined();

            await items[2].trigger("click");

            expect(items[0].classes("o-dropdown__item--active")).toBeTruthy();
            expect(items[1].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[2].classes("o-dropdown__item--active")).toBeTruthy();
            expect(menu.isVisible()).toBeTruthy();

            expect(dropdown.emitted("select")).toHaveLength(2);
            expect(dropdown.emitted("select")?.[1]).toContain(options[2].value);
            expect(dropdown.emitted("update:modelValue")).toHaveLength(2);
            expect(dropdown.emitted("update:modelValue")?.[1][0]).toHaveLength(
                2,
            );
            expect(dropdown.emitted("update:modelValue")?.[1][0]).toContain(
                options[0].value,
            );
            expect(dropdown.emitted("update:modelValue")?.[1][0]).toContain(
                options[2].value,
            );
            expect(dropdown.emitted("close")).toBeUndefined();

            await items[0].trigger("click");
            expect(items[0].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[1].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[2].classes("o-dropdown__item--active")).toBeTruthy();

            expect(dropdown.emitted("select")).toHaveLength(3);
            expect(dropdown.emitted("select")?.[2]).toContain(options[0].value);
            expect(dropdown.emitted("update:modelValue")).toHaveLength(3);
            expect(dropdown.emitted("update:modelValue")?.[2][0]).toHaveLength(
                1,
            );
            expect(dropdown.emitted("update:modelValue")?.[2][0]).toContain(
                options[2].value,
            );
            expect(dropdown.emitted("close")).toBeUndefined();
        });

        test("react accordingly when item is selected with keepOpen", async () => {
            const wrapper = mount(ODropdown, {
                props: {
                    active: true,
                    options,
                    keepOpen: true,
                    selectable: true,
                },
            });
            await setTimeout(); // await popover open

            const items = wrapper.findAll(".o-dropdown__item");
            expect(items.length).toBe(options.length);
            expect(items[0].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[1].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[2].classes("o-dropdown__item--active")).toBeFalsy();

            await items[0].trigger("click");

            expect(items[0].classes("o-dropdown__item--active")).toBeTruthy();
            expect(items[1].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[2].classes("o-dropdown__item--active")).toBeFalsy();

            const dropdown = wrapper.findComponent<ComponentPublicInstance>(
                '[data-oruga="dropdown"]',
            );
            expect(dropdown.emitted("update:modelValue")).toHaveLength(1);
            expect(dropdown.emitted("select")).toHaveLength(1);
            expect(dropdown.emitted("close")).toBeUndefined();
        });

        test("react accordingly when component has keepFirst", async () => {
            const wrapper = mount(ODropdown, {
                props: {
                    active: true,
                    options,
                    keepFirst: true,
                    selectable: true,
                },
            });
            await setTimeout(); // await popover open

            const dropdown = wrapper.find(".o-dropdown__menu");
            expect(dropdown.exists()).toBeTruthy();

            const focusedItem = wrapper.find(".o-dropdown__item--focused");
            expect(focusedItem.exists()).toBeTruthy();
            expect(focusedItem.text()).toContain(options[0].label);
        });

        test("react accordingly when is disabled", async () => {
            const wrapper = mount(ODropdown, {
                props: { options: simpleOptions, disabled: true, active: true },
                attachTo: document.body,
            });
            await setTimeout(); // await popover open

            expect(wrapper.classes("o-dropdown--disabled")).toBeTruthy();
            expect(wrapper.find(".o-dropdown__menu").isVisible()).toBeFalsy();

            const items = wrapper.findAll(".o-dropdown__item");
            expect(items.length).toBe(simpleOptions.length);
            expect(items[0].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[1].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[2].classes("o-dropdown__item--active")).toBeFalsy();

            await items[0].trigger("click");

            expect(items[0].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[1].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[2].classes("o-dropdown__item--active")).toBeFalsy();

            const dropdown = wrapper.findComponent<ComponentPublicInstance>(
                '[data-oruga="dropdown"]',
            );
            expect(dropdown.classes("o-dropdown--disabled")).toBeTruthy();
            expect(dropdown.emitted("update:modelValue")).toBeUndefined();
            expect(dropdown.emitted("select")).toBeUndefined();
            expect(dropdown.emitted("close")).toBeUndefined();
        });

        test("ignores a focused option when disabled while open", async () => {
            const wrapper = mount(ODropdown, {
                props: { options, selectable: true, selectOnFocus: true },
                slots: { trigger: "<button>Options</button>" },
                attachTo: document.body,
            });
            const trigger = wrapper.get("button");
            await trigger.trigger("click");
            await setTimeout();
            const items = wrapper.findAllComponents(ODropdownItem);
            await items[1].trigger("pointerenter");
            expect(wrapper.classes("o-dropdown--active")).toBe(true);

            await wrapper.setProps({ disabled: true });
            await trigger.trigger("keydown", { key: "Enter" });

            expect(wrapper.emitted("select")).toBeUndefined();
            expect(wrapper.emitted("update:modelValue")).toBeUndefined();
        });

        test("react accordingly when selected with keydown", async () => {
            const wrapper = mount(ODropdown, {
                props: {
                    options,
                    selectable: true,
                },
                attachTo: document.body,
            });
            await setTimeout(); // await popover open

            expect(wrapper.classes("o-dropdown--active")).toBeFalsy();

            const trigger = wrapper.find(".o-dropdown__trigger");
            expect(trigger.exists()).toBeTruthy();

            // open menu with trigger click
            await trigger.trigger("click");
            await setTimeout(); // await popover open

            expect(wrapper.classes("o-dropdown--active")).toBeTruthy();

            let menu = wrapper.find(".o-dropdown__menu");

            expect(menu.exists()).toBeTruthy();
            expect(menu.isVisible()).toBeTruthy();

            await trigger.trigger("keydown", { key: "Down" });
            await trigger.trigger("keydown", { key: "Enter" });

            expect(wrapper.emitted("select")).toStrictEqual([
                [options[0].value],
            ]);
            expect(wrapper.emitted("update:modelValue")).toStrictEqual([
                [options[0].value],
            ]);

            menu = wrapper.find(".o-dropdown__menu");

            expect(menu.exists()).toBeTruthy();
            expect(menu.isVisible()).toBeFalsy();
        });

        test("deselect an object value equal to a selected value with multiple prop", async () => {
            const objectOptions: DropdownOptions<{ id: number }> = [
                { label: "Item 1", value: { id: 1 } },
                { label: "Item 2", value: { id: 2 } },
            ];

            const wrapper = mount(ODropdown, {
                props: {
                    active: true,
                    options: objectOptions,
                    // equal to the option values, but different objects
                    modelValue: [{ id: 1 }, { id: 2 }],
                    selectable: true,
                    multiple: true,
                    keepOpen: true,
                },
            });
            await setTimeout(); // await popover open

            const items = wrapper.findAll(".o-dropdown__item");
            expect(items[0].classes("o-dropdown__item--active")).toBeTruthy();
            expect(items[1].classes("o-dropdown__item--active")).toBeTruthy();

            await items[0].trigger("click");

            expect(items[0].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[1].classes("o-dropdown__item--active")).toBeTruthy();
            expect(wrapper.emitted("update:modelValue")).toStrictEqual([
                [[{ id: 2 }]],
            ]);
        });

        test("do not update an object value equal to the selected value", async () => {
            const objectOptions: DropdownOptions<{ id: number }> = [
                { label: "Item 1", value: { id: 1 } },
                { label: "Item 2", value: { id: 2 } },
            ];

            const wrapper = mount(ODropdown, {
                props: {
                    active: true,
                    options: objectOptions,
                    // equal to the option value, but a different object
                    modelValue: { id: 1 },
                    selectable: true,
                },
            });
            await setTimeout(); // await popover open

            const items = wrapper.findAll(".o-dropdown__item");
            expect(items[0].classes("o-dropdown__item--active")).toBeTruthy();

            await items[0].trigger("click");

            expect(items[0].classes("o-dropdown__item--active")).toBeTruthy();
            expect(wrapper.emitted("select")).toStrictEqual([[{ id: 1 }]]);
            expect(wrapper.emitted("update:modelValue")).toBeUndefined();
        });

        describe.each([0, false, ""])(
            "handle the falsy option value %o",
            (value) => {
                const falsyOptions: DropdownOptions<number | boolean | string> =
                    [
                        { label: "Falsy", value },
                        { label: "Truthy", value: 1 },
                    ];

                test("select the value on focus with selectOnFocus", async () => {
                    const wrapper = mount(ODropdown, {
                        props: {
                            active: true,
                            options: falsyOptions,
                            selectable: true,
                            selectOnFocus: true,
                        },
                        attachTo: document.body,
                    });
                    await setTimeout(); // await popover open

                    const trigger = wrapper.find(".o-dropdown__trigger");
                    await trigger.trigger("keydown", { key: "Down" });

                    expect(wrapper.emitted("select")).toStrictEqual([[value]]);
                    expect(wrapper.emitted("update:modelValue")).toStrictEqual([
                        [value],
                    ]);
                });

                test("select the value on close with selectOnClose", async () => {
                    const wrapper = mount(ODropdown, {
                        props: {
                            active: true,
                            options: falsyOptions,
                            selectable: true,
                            selectOnClose: true,
                            keepOpen: true,
                        },
                        attachTo: document.body,
                    });
                    await setTimeout(); // await popover open

                    const trigger = wrapper.find(".o-dropdown__trigger");
                    await trigger.trigger("keydown", { key: "Down" });
                    expect(wrapper.emitted("select")).toBeUndefined();

                    await trigger.trigger("keydown", { key: "Escape" });
                    await nextTick(); // await dom update

                    expect(wrapper.classes("o-dropdown--active")).toBeFalsy();
                    expect(wrapper.emitted("select")).toStrictEqual([[value]]);
                    expect(wrapper.emitted("update:modelValue")).toStrictEqual([
                        [value],
                    ]);
                });
            },
        );
    });

    describe("handle options props correctly", () => {
        test("react accordingly when is using objects values", async () => {
            const wrapper = mount(ODropdown, {
                props: { active: true, options, selectable: true },
                attachTo: document.body,
            });
            await setTimeout(); // await popover open

            const items = wrapper.findAll('[data-oruga="dropdown-item"]');
            expect(items.length).toBe(options.length);

            items.forEach((item, index) => {
                expect(item.text()).toStrictEqual(options[index].label);
            });

            const item = items[1];
            await item.trigger("click");
            expect(items[0].classes("o-dropdown__item--active")).toBeFalsy();
            expect(items[1].classes("o-dropdown__item--active")).toBeTruthy();
            expect(items[2].classes("o-dropdown__item--active")).toBeFalsy();

            const dropdown = wrapper.findComponent<ComponentPublicInstance>(
                '[data-oruga="dropdown"]',
            );
            expect(dropdown.emitted("update:modelValue")).toHaveLength(1);
            expect(dropdown.emitted("update:modelValue")?.[0][0]).toStrictEqual(
                options[1].value,
            );
            expect(dropdown.emitted("select")).toHaveLength(1);
            expect(dropdown.emitted("select")?.[0][0]).toStrictEqual(
                options[1].value,
            );
            expect(dropdown.emitted("close")).toHaveLength(1);
        });

        test("handle options as primitves correctly", async () => {
            const options: OptionsProp = ["Flint", "Silver", "Vane", 0, 1, 2];

            const wrapper = mount(ODropdown, { props: { options } });
            await nextTick(); // await dropdown item rendered

            const optionElements = wrapper.findAll(
                '[data-oruga="dropdown-item"]',
            );
            expect(optionElements).toHaveLength(options.length);

            optionElements.forEach((el, idx) => {
                expect(el.text()).toBe(String(options[idx]));
                expect(el.attributes("aria-disabled")).toBe("false");
            });
        });

        test("handle options as object correctly", async () => {
            const options: OptionsProp = {
                flint: "Flint",
                silver: "Silver",
                vane: "Vane",
                0: "Zero",
                1: "One",
                2: "Two",
            };

            const wrapper = mount(ODropdown, { props: { options } });
            await nextTick(); // await dropdown item rendered

            const optionElements = wrapper.findAll(
                '[data-oruga="dropdown-item"]',
            );
            expect(optionElements).toHaveLength(Object.keys(options).length);

            optionElements.forEach((el, idx) => {
                expect(el.text()).toBe(Object.entries(options)[idx][1]);
                expect(el.attributes("aria-disabled")).toBe("false");
            });
        });

        test("handle options as options array correctly", async () => {
            const options: DropdownOptions<string | number> = [
                { label: "Flint", value: "flint" },
                { label: "Silver", value: "silver", disabled: true },
                { label: "Vane", value: "vane" },
                { label: "Zero", value: 0 },
                {
                    label: "One",
                    value: 1,
                    href: "google.com",
                    target: "_blank",
                },
                { label: "Two", value: 2, disabled: true },
            ];

            const wrapper = mount(ODropdown, { props: { options } });
            await nextTick(); // await dropdown item rendered

            const optionElements = wrapper.findAll(
                '[data-oruga="dropdown-item"]',
            );
            expect(optionElements).toHaveLength(options.length);

            optionElements.forEach((el, idx) => {
                expect(el.text()).toBe(options[idx].label);
                expect(el.attributes("aria-disabled")).toBe(
                    options[idx].disabled ? "true" : "false",
                );
            });
        });

        test("handle grouped options correctly", async () => {
            const options: DropdownOptions<string | number | object> = [
                {
                    label: "Black Sails",
                    options: [
                        { label: "Flint", value: "flint" },
                        { label: "Silver", value: "silver" },
                        { label: "Vane", value: "vane" },
                        { label: "Billy", value: "billy" },
                    ],
                },
                {
                    label: "Breaking Bad",
                    options: {
                        heisenberg: "Heisenberg",
                        jesse: "Jesse",
                        saul: "Saul",
                        mike: "Mike",
                    },
                },
                {
                    label: "Game of Thrones",
                    disabled: true,
                    options: [
                        "Tyrion Lannister",
                        "Jamie Lannister",
                        "Daenerys Targaryen",
                        "Jon Snow",
                    ],
                },
            ];

            const wrapper = mount(ODropdown, { props: { options } });
            await nextTick(); // await dropdown item rendered

            const optionElements = wrapper.findAll(
                '[data-oruga="dropdown-item"]',
            );
            expect(optionElements).toHaveLength(15);

            // every fifth element is a group header
            optionElements
                .filter((_, idx) => idx % 5 == 0)
                .forEach((el, g_idx) => {
                    const option = options[g_idx];
                    expect(el.text()).toBe(option.label);
                    expect(el.attributes("aria-disabled")).toBe(
                        option.disabled ? "true" : "false",
                    );
                    expect(
                        el.classes("o-dropdown__item--decorative"),
                    ).toBeTruthy();
                    expect(
                        el.classes("o-dropdown__item--clickable"),
                    ).toBeFalsy();
                });

            optionElements.forEach((el, idx) => {
                // group headers are checked above
                if (idx % 5 == 0) return;

                const g_idx = Math.floor(idx / 5);
                const o_idx = (idx % 5) - 1;
                const g_options = options[g_idx].options;

                let optionLabel;
                if (idx < 5) {
                    optionLabel = (
                        g_options[o_idx] as DropdownItemProps<number>
                    ).label;
                } else if (idx < 10) {
                    optionLabel = Object.entries(g_options)[o_idx][1];
                } else {
                    optionLabel = g_options[o_idx];
                }

                expect(el.text()).toBe(optionLabel);
            });
        });
    });

    describe("menu keyboard focus", () => {
        const mountMenu = async (
            attrs = "",
            trigger = "<button>Open</button>",
        ) => {
            const wrapper = mount(
                {
                    components: { ODropdown, ODropdownItem },
                    template: `<o-dropdown ${attrs}>
                        <template #trigger>${trigger}</template>
                        <o-dropdown-item label="One" />
                        <o-dropdown-item label="Two" disabled />
                        <o-dropdown-item label="Three" />
                    </o-dropdown>`,
                },
                { attachTo: document.body },
            );
            await setTimeout();

            const target = wrapper.find<HTMLElement>("button, input");
            target.element.focus();
            await wrapper.find(".o-dropdown__trigger").trigger("click");
            await setTimeout();

            const press = async (key: string) => {
                const event = new KeyboardEvent("keydown", {
                    key,
                    bubbles: true,
                    cancelable: true,
                });
                document.activeElement!.dispatchEvent(event);
                await setTimeout();
                return event;
            };
            // the item which the focused element announces as active
            const announced = () => {
                const id = document.activeElement!.getAttribute(
                    "aria-activedescendant",
                );
                return id && document.getElementById(id)?.textContent?.trim();
            };

            const dropdown = wrapper.findComponent(ODropdown);
            return { target, press, announced, dropdown };
        };

        test("the focused element announces the active item", async () => {
            const { press, announced } = await mountMenu();

            await press("ArrowDown");
            expect(document.activeElement!.role).toBe("menu");
            expect(announced()).toBe("One");

            await press("ArrowDown");
            expect(announced()).toBe("Three");

            await press("Home");
            expect(announced()).toBe("One");

            await press("End");
            expect(announced()).toBe("Three");
        });

        test("works with a component as trigger tag", async () => {
            const wrapper = mount(ODropdown, {
                props: { options, label: "Open", triggerTag: OButton },
                attachTo: document.body,
            });
            await setTimeout();
            const button = wrapper.find("button");
            button.element.focus();
            await button.trigger("click");
            await setTimeout();

            await button.trigger("keydown", { key: "ArrowDown" });
            const menu = wrapper.find("[role='menu']");
            expect(document.activeElement).toBe(menu.element);

            await menu.trigger("keydown", { key: "Enter" });
            expect(wrapper.emitted("select")).toStrictEqual([[1]]);
            expect(wrapper.emitted("close")).toHaveLength(1);
            expect(document.activeElement).toBe(button.element);
        });

        test("keepFirst moves the focus into the menu on open", async () => {
            const { announced } = await mountMenu("keep-first");

            expect(announced()).toBe("One");
        });

        // the browser would click the trigger and reopen if Enter is not prevented
        test.each([
            ["Escape", false],
            ["Tab", false],
            ["Enter", true],
            [" ", true],
        ])(
            "returns the focus to the trigger on key '%s'",
            async (key, prevented) => {
                const { target, press, dropdown } = await mountMenu();
                await press("ArrowDown");
                const event = await press(key);

                expect(document.activeElement).toBe(target.element);
                expect(dropdown.emitted("close")).toHaveLength(1);
                expect(event.defaultPrevented).toBe(prevented);
            },
        );

        test("stays open with openOnHover and does not reopen with openOnFocus", async () => {
            const { press, announced, dropdown } = await mountMenu(
                "open-on-hover open-on-focus",
            );
            await press("ArrowDown");
            expect(announced()).toBe("One");
            expect(dropdown.emitted("close")).toBeUndefined();

            await press("Escape");
            expect(dropdown.emitted("open")).toHaveLength(1);
            expect(dropdown.emitted("close")).toHaveLength(1);
        });

        test("keeps the focus in the menu with keepOpen", async () => {
            const { press, announced } = await mountMenu("keep-open");
            await press("ArrowDown");
            await press("Enter");
            expect(announced()).toBe("One");
        });

        test("arrow keys still work after clicking an item with keepOpen", async () => {
            const { press, announced, dropdown } = await mountMenu("keep-open");
            const item = dropdown.find<HTMLElement>("[role='menuitem']");
            item.element.focus(); // the browser focuses a clicked item
            await item.trigger("pointerenter");
            await item.trigger("click");

            await press("ArrowDown");
            expect(announced()).toBe("Three");
        });

        test.each([
            ["a text field", "", "<input />"],
            ["a selectable dropdown", "selectable", "<button>Open</button>"],
        ])("keeps the focus on %s", async (_, attrs, trigger) => {
            const { target, press } = await mountMenu(attrs, trigger);
            await press("ArrowDown");
            expect(document.activeElement).toBe(target.element);
        });
    });

    describe("props toggled after setup", () => {
        /** fake the layout of the menu, which jsdom does not compute */
        function fakeScrollPosition(
            menu: HTMLElement,
            scrollTop: number,
        ): void {
            Object.defineProperty(menu, "scrollHeight", { value: 300 });
            Object.defineProperty(menu, "clientHeight", { value: 100 });
            Object.defineProperty(menu, "scrollTop", { value: scrollTop });
        }

        test("scroll events are emitted after scrollable is enabled", async () => {
            const wrapper = mount(ODropdown, {
                props: { active: true, scrollable: false },
                attachTo: document.body,
            });
            await setTimeout(); // await popover open
            const menu = wrapper.find(".o-dropdown__menu").element;
            fakeScrollPosition(menu as HTMLElement, 200);

            menu.dispatchEvent(new Event("scroll"));
            await setTimeout(150); // await debounce
            expect(wrapper.emitted("scroll-end")).toBeUndefined();

            await wrapper.setProps({ scrollable: true });
            await nextTick(); // await listener registration

            menu.dispatchEvent(new Event("scroll"));
            await setTimeout(150); // await debounce
            expect(wrapper.emitted("scroll-end")).toHaveLength(1);
        });

        test("scroll events stop after scrollable is disabled", async () => {
            const wrapper = mount(ODropdown, {
                props: { active: true, scrollable: true },
                attachTo: document.body,
            });
            await setTimeout(); // await popover open
            const menu = wrapper.find(".o-dropdown__menu").element;
            fakeScrollPosition(menu as HTMLElement, 200);

            await wrapper.setProps({ scrollable: false });
            await nextTick(); // await listener removal

            menu.dispatchEvent(new Event("scroll"));
            await setTimeout(150); // await debounce
            expect(wrapper.emitted("scroll-end")).toBeUndefined();
        });

        test("closes on click outside after closeOnOutside is enabled", async () => {
            const wrapper = mount(ODropdown, {
                props: { active: true, closeOnOutside: false },
                attachTo: document.body,
            });
            await setTimeout(); // await popover open

            await wrapper.setProps({ closeOnOutside: true });
            await nextTick(); // await listener registration

            window.dispatchEvent(new Event("click"));
            await nextTick(); // await dom update
            expect(wrapper.emitted("close")).toHaveLength(1);
        });

        test("closes on page scroll after closeOnScroll is enabled", async () => {
            const wrapper = mount(ODropdown, {
                props: { active: true, closeOnScroll: false },
                attachTo: document.body,
            });
            await setTimeout(); // await popover open

            await wrapper.setProps({ closeOnScroll: true });
            await nextTick(); // await listener registration

            window.dispatchEvent(new Event("scroll"));
            await nextTick(); // await dom update
            expect(wrapper.emitted("close")).toHaveLength(1);
        });
    });
});
