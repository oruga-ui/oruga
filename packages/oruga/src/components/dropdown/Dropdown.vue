<script setup lang="ts" generic="T, IsMultiple extends boolean = false">
import {
    computed,
    nextTick,
    ref,
    watch,
    useId,
    useTemplateRef,
    type Component,
} from "vue";

import ODropdownItem from "../dropdown/DropdownItem.vue";

import { getDefault } from "@/utils/config";
import {
    toCssDimension,
    isDefined,
    isEqual,
    isMobileAgent,
    isTrueish,
    mod,
} from "@/utils/helpers";
import { isClient } from "@/utils/ssr";
import {
    defineClasses,
    normalizeOptions,
    useProviderParent,
    useMatchMedia,
    useClickOutside,
    usePreventScrolling,
    useEventListener,
    useScrollEvents,
    scrollElementInView,
    unrefElement,
    useIndexer,
    isGroupOption,
    usePopoverAPI,
    useTeleport,
    type OptionGroupItem,
    type OptionItem,
} from "@/composables";

import type {
    DropdownChildItem,
    DropdownComponent,
    DropdownItemComponent,
} from "./types";
import type { DropdownItemProps, DropdownProps } from "./props";
import { injectField } from "../field/fieldInjection";

type ModelValue = DropdownProps<T, IsMultiple>["modelValue"];

/**
 * Dropdowns are very versatile, can used as a quick menu or even like a select for discoverable content.
 * @displayName Dropdown
 * @requires ./DropdownItem.vue
 * @style _dropdown.scss
 */
defineOptions({
    isOruga: true,
    name: "ODropdown",
    configField: "dropdown",
    inheritAttrs: false,
});

const props = withDefaults(defineProps<DropdownProps<T, IsMultiple>>(), {
    override: undefined,
    modelValue: undefined,
    // multiple: false,
    options: undefined,
    active: false,
    label: undefined,
    disabled: false,
    selectable: false,
    keepOpen: () => getDefault("dropdown.keepOpen", false),
    keepFirst: () => getDefault("dropdown.keepFirst", false),
    closeOnOutside: () => getDefault("dropdown.closeOnOutside", true),
    closeOnScroll: () => getDefault("dropdown.closeOnScroll", false),
    selectOnFocus: () => getDefault("dropdown.selectOnFocus", false),
    selectOnClose: () => getDefault("dropdown.selectOnClose", false),
    expanded: false,
    position: () => getDefault("dropdown.position", "bottom"),
    scrollable: false,
    maxHeight: () => getDefault("dropdown.maxHeight", 200),
    menuId: () => useId(),
    menuTag: () => getDefault("dropdown.menuTag", "div"),
    itemTag: () => getDefault("dropdown.itemTag", "div"),
    triggerTag: () => getDefault("dropdown.triggerTag", "div"),
    openOnClick: () => getDefault("dropdown.openOnClick", true),
    openOnContextmenu: () => getDefault("dropdown.openOnContextmenu", false),
    openOnHover: () => getDefault("dropdown.openOnHover", false),
    openOnFocus: () => getDefault("dropdown.openOnFocus", false),
    delay: undefined,
    desktopModal: () => getDefault("dropdown.desktopModal", false),
    mobileModal: () => getDefault("dropdown.mobileModal", true),
    mobileBreakpoint: () => getDefault("dropdown.mobileBreakpoint"),
    animation: () => getDefault("dropdown.animation", "fade"),
    teleport: () => getDefault("dropdown.teleport", false),
    clipScroll: () => getDefault("dropdown.clipScroll", false),
    ariaLabel: undefined,
});

const emits = defineEmits<{
    /**
     * modelValue prop two-way binding
     * @param value {unknown | unknown[]} - updated modelValue prop
     */
    // eslint-disable-next-line vue/no-unused-emit-declarations -- emitted by defineModel
    "update:model-value": [value: ModelValue];
    /**
     * active prop two-way binding
     * @param value {boolean} - updated active prop
     */
    "update:active": [value: boolean];
    /**
     * on select event - fired before update:modelValue
     * @param value {unknown} - selected value
     */
    select: [value: T];
    /**
     * @deprecated use update:model-value instead
     * on change event - fired after update:modelValue
     * @param value {unknown | unknown[]} - selected value
     */
    change: [value: ModelValue];
    /**
     * on active state changes to true
     * @param event {Event} - native event
     */
    open: [event: Event];
    /**
     * on active state changes to false
     * @param event {Event} - native event
     */
    close: [event: Event];
    /** the list inside the dropdown reached the start */
    "scroll-start": [];
    /** the list inside the dropdown reached it's end */
    "scroll-end": [];
}>();

defineSlots<{
    /**
     * Override the trigger element, default is label prop
     * @param active {boolean} - dropdown active state
     * @param value {unknown | unknown[]} - the selected value
     * @param toggle {(): void} - toggle dropdown active state
     */
    trigger?(props: {
        active: boolean;
        value: ModelValue;
        toggle: () => void;
    }): void;
    /**
     * Define the dropdown items here
     * @param toggle {(): void} - toggle dropdown active state
     */
    default?(props: { toggle: () => void }): void;
    /**
     * Define extra items here before the options defined by prop
     * @param toggle {(): void} - toggle dropdown active state
     */
    before?(props: { toggle: () => void }): void;
    /**
     * Define extra items here after the options defined by prop
     * @param toggle {(): void} - toggle dropdown active state
     */
    after?(props: { toggle: () => void }): void;
    /**
     * Define the content to show if the list is empty
     * @param toggle {(): void} - toggle dropdown active state
     */
    empty?(props: { toggle: () => void }): void;
    /**
     * Override the option group
     * @param group {object} - options group item
     */
    group?(props: { group: OptionGroupItem<DropdownItemProps<T>> }): void;
    /**
     * Override the label, default is label prop
     * @param option {object} - option item
     */
    option?(props: { option: OptionItem<DropdownItemProps<T>> }): void;
}>();

const triggerRef = useTemplateRef<HTMLElement | Component>("triggerElement");
const menuRef = useTemplateRef<HTMLElement | Component>("menuElement");

// inject parent field component if used inside one
const { parentField } = injectField();

// set field labelId or create a unique label id if a label is given
const labelId = props.labelledby ?? parentField.value?.labelId;

/** unique key sequencer */
const indexer = useIndexer();

/** normalized programamtic options */
const normalizedOptions = computed(() =>
    normalizeOptions(props.options, indexer, true),
);

// the selected item value, use v-model to make it two-way binding
const vmodel = defineModel<ModelValue>({ default: undefined });

// the active state of the dropdown, use v-model:active to make it two-way binding
const isActive = defineModel<boolean>("active", { default: false });

const _teleport = useTeleport(props.teleport);

const { isMobile } = useMatchMedia(props.mobileBreakpoint);

// check if client is mobile native
const isMobileNative = isClient && isMobileAgent.any();

// check if should be shown as modal
const isModal = computed(() =>
    isMobile.value ? props.mobileModal : props.desktopModal,
);

const popoverPosition = computed(() =>
    isModal.value ? "centered" : props.position,
);

const {
    open: openPopover,
    close: closePopover,
    toggle: togglePopover,
} = usePopoverAPI({
    position: popoverPosition,
    delay: props.delay,
    behavior: "manual",
    trigger: isActive,
    disabled: () => props.disabled,
    targetRef: triggerRef,
    contentRef: menuRef,
    onToggle: onPopoverToggle,
    onBeforeToggle: onPopoverBeforeToggle,
});

const contentStyle = computed(() => ({
    maxHeight: props.scrollable ? toCssDimension(props.maxHeight) : null,
    overflow: props.scrollable ? "auto" : null,
}));

const hoverable = computed(() => props.openOnHover);

const toggleScroll = usePreventScrolling(props.clipScroll);

watch(
    isActive,
    (value) => {
        // on active set event handler if not open as modal
        if (value) {
            // keep first option always pre-focused
            if (props.keepFirst && !focusedItem.value) moveFocus(1);
        }
        if (isModal.value) toggleScroll(value);
    },
    { flush: "post" },
);

// #region --- Child Items ---

// provided data is a computed ref to ensure reactivity
const provideData = computed<DropdownComponent<T>>(() => ({
    menuId: props.menuId,
    itemTag: props.itemTag,
    disabled: props.disabled,
    multiple: isTrueish(props.multiple),
    selectable: props.selectable,
    selected: vmodel.value,
    focsuedIdentifier: focusedItem.value?.identifier,
    selectItem,
    focusItem,
}));

/** provide functionalities and data to child item components */
const { childItems } = useProviderParent<
    DropdownItemComponent<T>,
    DropdownComponent<T>
>({
    rootRef: menuRef,
    data: provideData,
});

watch(
    childItems,
    () => {
        // change pre-focused element when items change and keepFirst
        if (isActive.value && props.keepFirst) {
            focusedItem.value = undefined;
            moveFocus(1);
        }
    },
    { deep: true, flush: "post" },
);

/** is any option visible */
const hasViableItems = computed(() =>
    childItems.value.some((item) => item.data.isViable),
);

/**
 * Get the first 'viable' child, starting at startingIndex and in the direction specified
 * by the boolean parameter forward. In other words, first try to select the child at index
 * startingIndex, and if it is not visible or it is disabled, then go to the index in the
 * specified direction until either returning to startIndex or finding a viable child item.
 */
function getFirstViableItem(
    startingIndex: number,
    delta: 1 | -1,
): DropdownChildItem<T> {
    let newIndex = mod(
        focusedItem.value?.index == startingIndex
            ? startingIndex + delta
            : startingIndex,
        childItems.value.length,
    );
    for (
        ;
        newIndex !== focusedItem.value?.index;
        newIndex = mod(newIndex + delta, childItems.value.length)
    ) {
        // Break if the item at this index is viable (not disabled or hidden)
        if (childItems.value[newIndex].data.isViable) break;
    }

    return childItems.value[newIndex];
}

// #endregion --- Child Items ---

// #region --- Trigger Handler ---

if (isClient) {
    // The listeners follow their props reactively, so they also work when a
    // prop is toggled after setup.

    // set infinite scroll handler
    useScrollEvents(
        menuRef,
        {
            onScrollEnd: () => emits("scroll-end"),
            onScrollStart: () => emits("scroll-start"),
        },
        {
            trigger: () => props.scrollable,
            passive: true,
        },
    );

    // set click outside handler
    useClickOutside([menuRef, triggerRef], onClickedOutside, {
        trigger: () => isActive.value && props.closeOnOutside,
        passive: true,
    });

    // set scroll page event
    useEventListener(window, "scroll", onPageScroll, {
        trigger: () => isActive.value && props.closeOnScroll,
        passive: true,
    });
}

/** Close dropdown if clicked outside. */
function onClickedOutside(): void {
    if (!props.closeOnOutside) return;
    closePopover();
}

/** Close dropdown if page get scrolled. */
function onPageScroll(): void {
    if (!props.closeOnScroll) return;
    closePopover();
}

function onTriggerClick(): void {
    // check if is mobile native and hoverable together
    if (isMobileNative && hoverable.value) togglePopover();
    // check normal click conditions
    if (!props.openOnClick) return;
    if (isActive.value) closePopover();
    else openPopover();
}

function onTriggerContextMenu(event: Event): void {
    if (!props.openOnContextmenu) return;
    event.preventDefault();
    openPopover();
}

function onTriggerFocus(event: Event): void {
    triggerFocusElement = event.target as HTMLElement;
    if (!props.openOnFocus || isFocusReturning) return;
    openPopover();
}

function onTriggerHover(): void {
    if (isMobileNative) return;
    if (!props.openOnHover) return;
    openPopover();
}

function onTriggerHoverLeave(): void {
    if (isMobileNative) return;
    if (!props.openOnHover) return;
    closePopover();
}

/** Close the hoverable dropdown if the focus leaves it. */
function onFocusOut(event: FocusEvent): void {
    const target = event.relatedTarget as Node | null;
    // moving the focus between the trigger and the menu does not leave the dropdown
    if (unrefElement(triggerRef)?.contains(target)) return;
    if (unrefElement(menuRef)?.contains(target)) return;
    onTriggerHoverLeave();
}

function onPopoverBeforeToggle(event: ToggleEvent): void {
    // return the focus before the menu gets hidden, otherwise it would be lost
    if (event.newState !== "open" && !props.selectable && isMenuFocused())
        focusTrigger();
}

function onPopoverToggle(event: ToggleEvent): void {
    if (event.newState === "open") {
        isActive.value = true;
        emits("open", event);
    } else {
        // select item when dropdown closed
        if (
            props.selectOnClose &&
            focusedItem.value &&
            isDefined(focusedItem.value.data.value)
        )
            selectItem(focusedItem.value);

        // reset focused item
        if (focusedItem.value) {
            unrefElement(focusedItem.value.el)?.blur();
            focusedItem.value = undefined;
        }

        isActive.value = false;
        emits("close", event);
    }
}

// #endregion --- Trigger Handler ---

// #region --- Select Feature ---

/**
 * Click listener from DropdownItem.
 *   1. Set new selected item.
 *   2. Update v-model.
 *   3. Close the dropdown.
 */
function selectItem(item: DropdownChildItem<T>): void {
    if (props.disabled) return;

    const value = item.data.value!;
    emits("select", value);

    if (props.selectable) {
        // set selected option
        if (isTrueish(props.multiple)) {
            if (vmodel.value && Array.isArray(vmodel.value)) {
                if (!vmodel.value.some((val) => isEqual(val, value))) {
                    // add a value
                    vmodel.value = [...vmodel.value, value] as ModelValue;
                } else {
                    // remove a value
                    vmodel.value = vmodel.value.filter(
                        (val) => !isEqual(val, value),
                    ) as ModelValue;
                }
            } else {
                // init new value array
                vmodel.value = [value] as ModelValue;
            }
            // emit change after vmodel has changed
            nextTick(() => emits("change", vmodel.value));
        } else {
            if (!isEqual(vmodel.value, value)) {
                // update a single value

                vmodel.value = value as ModelValue;
                // emit change after vmodel has changed
                nextTick(() => emits("change", vmodel.value));
            }
        }
    }

    // a menu which stays open keeps the focus, so the arrow keys go on from here
    if (props.keepOpen && !props.selectable && isMenuFocused())
        unrefElement(menuRef)?.focus({ preventScroll: true });
    else unrefElement(triggerRef)?.focus();

    if (props.keepOpen) return;
    closePopover();
}

// #endregion --- Select Feature ---

// #region --- Focus Feature ---

const focusedItem = ref<DropdownChildItem<T>>();

const focusedItemId = computed(() =>
    focusedItem.value
        ? `${props.menuId}-${focusedItem.value.identifier}`
        : undefined,
);

/** the element inside the trigger which was focused last */
let triggerFocusElement: HTMLElement | undefined;
let isFocusReturning = false;

/** Check if the focus is on the menu or inside of it. */
function isMenuFocused(): boolean {
    return !!unrefElement(menuRef)?.matches(":focus, :focus-within");
}

/**
 * Move the focus from the trigger to the menu, which refers to the active item.
 * The trigger can not do this, because `aria-activedescendant` is not supported on a button.
 * A selectable dropdown and a text field keep the focus.
 */
function focusMenu(): void {
    if (props.selectable) return;
    const trigger = unrefElement(triggerRef);
    if (!trigger?.matches(":focus, :focus-within")) return;
    if (triggerFocusElement?.matches("input, textarea")) return;
    unrefElement(menuRef)?.focus({ preventScroll: true });
}

/** Return the focus to the trigger without opening the dropdown again. */
function focusTrigger(): void {
    isFocusReturning = true;
    const trigger = triggerFocusElement ?? unrefElement(triggerRef);
    trigger?.focus({ preventScroll: true });
    isFocusReturning = false;
}

/** Hover listener from DropdownItem. */
function focusItem(value: DropdownChildItem<T>): void {
    focusedItem.value = value;
}

/** Menu hover leave event handler. */
function onMenuHoverLeave(): void {
    focusedItem.value = undefined;
}

/** Set focus on a tab item. */
function moveFocus(delta: 1 | -1): void {
    if (!hasViableItems.value) return;
    const item = getFirstViableItem(focusedItem.value?.index || 0, delta);
    setFocus(item);
}

/** Set focus on a dropdown item. */
function setFocus(item: DropdownChildItem<T>): void {
    if (props.selectOnFocus && isDefined(item.data.value)) selectItem(item);

    // set item as focused
    focusedItem.value = item;
    if (isActive.value) focusMenu();

    // scroll item into view
    scrollElementInView(menuRef, item.el);
}

function onUpPressed(): void {
    if (!isActive.value) return openPopover();
    moveFocus(-1);
}

function onDownPressed(): void {
    if (!isActive.value) return openPopover();
    moveFocus(1);
}

function onEnter(event: Event): void {
    if (!isActive.value) return;
    if (!focusedItem.value) return;
    setFocus(focusedItem.value);
    focusedItem.value.data.selectItem();
    // prevent other event handler
    event.stopPropagation();
}

/** Go to the first viable item */
function onHomePressed(event: Event): void {
    const target = event.target as HTMLElement;
    // do not prevent default for HTMLElements with native keyboard "Home" key event behavior
    if (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA")
        event.preventDefault();

    openPopover();
    if (!hasViableItems.value) return;
    const item = getFirstViableItem(0, 1);
    setFocus(item);
}

/** Go to the last viable item */
function onEndPressed(event: Event): void {
    const target = event.target as HTMLElement;
    // do not prevent default for HTMLElements with native keyboard "End" key event behavior
    if (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA")
        event.preventDefault();

    openPopover();
    if (!hasViableItems.value) return;
    const item = getFirstViableItem(childItems.value.length - 1, -1);
    setFocus(item);
}

function onEscape(): void {
    closePopover();
}

// #endregion --- Focus Feature ---

// #region --- Computed Component Classes ---

const rootClasses = defineClasses(
    ["rootClass", "o-dropdown"],
    [
        "disabledClass",
        "o-dropdown--disabled",
        null,
        computed(() => props.disabled),
    ],
    [
        "expandedClass",
        "o-dropdown--expanded",
        null,
        computed(() => props.expanded),
    ],
    ["mobileClass", "o-dropdown--mobile", null, isMobile],
    ["hoverableClass", "o-dropdown--hoverable", null, hoverable],
    ["activeClass", "o-dropdown--active", null, isActive],
    [
        "teleportClass",
        "o-dropdown--teleport",
        null,
        computed(() => !!props.teleport),
    ],
);

const triggerClasses = defineClasses(["triggerClass", "o-dropdown__trigger"]);

const contentClasses = defineClasses(
    ["menuClass", "o-dropdown__menu"],
    ["contentClass", "o-dropdown__content"],
    ["contentActiveClass", "o-dropdown__content--active", null, isActive],
    ["contentModalClass", "o-dropdown__content--modal", null, isModal],
    ["contentBackdropClass", "o-dropdown__content--backdrop", null, isModal],
);

// #endregion --- Computed Component Classes ---

// #region --- Expose Public Functionalities ---

/** expose functionalities for programmatic usage */
defineExpose({
    value: vmodel,
    items: childItems,
    open: openPopover,
    close: closePopover,
    toggle: togglePopover,
});

// #endregion --- Expose Public Functionalities ---
</script>

<template>
    <div
        data-oruga="dropdown"
        :class="rootClasses"
        @pointerleave="onTriggerHoverLeave"
        @focusout="onFocusOut">
        <component
            :is="triggerTag"
            ref="triggerElement"
            v-bind="$attrs"
            :class="triggerClasses"
            :role="selectable ? 'combobox' : undefined"
            :tabindex="disabled ? -1 : undefined"
            :disabled="disabled || undefined"
            :aria-haspopup="selectable ? 'listbox' : 'menu'"
            :aria-expanded="selectable ? isActive : undefined"
            :aria-activedescendant="selectable ? focusedItemId : undefined"
            :aria-disabled="disabled"
            :aria-labelledby="selectable ? labelId : undefined"
            :aria-label="selectable ? ariaLabel : undefined"
            :aria-controls="selectable ? menuId : undefined"
            @click="onTriggerClick"
            @contextmenu="onTriggerContextMenu"
            @pointerenter="onTriggerHover"
            @focus.capture="onTriggerFocus"
            @keydown.tab="onEscape"
            @keydown.escape="onEscape"
            @keydown.enter.capture="onEnter"
            @keydown.space.capture="onEnter"
            @keydown.up.prevent="onUpPressed"
            @keydown.down.prevent="onDownPressed"
            @keydown.home="onHomePressed"
            @keydown.end="onEndPressed">
            <slot
                name="trigger"
                :active="isActive"
                :value="modelValue as ModelValue"
                :toggle="onTriggerClick">
                {{ label }}
            </slot>
        </component>

        <Teleport :to="_teleport.to" :disabled="_teleport.disabled">
            <transition :name="animation">
                <!-- eslint-disable-next-line vue/require-toggle-inside-transition -->
                <component
                    :is="menuTag"
                    :id="menuId"
                    ref="menuElement"
                    :tabindex="-1"
                    :class="contentClasses"
                    :style="contentStyle"
                    :role="selectable ? 'listbox' : 'menu'"
                    :aria-labelledby="labelId"
                    :aria-label="ariaLabel"
                    :aria-hidden="!selectable ? disabled : undefined"
                    :aria-activedescendant="
                        !selectable ? focusedItemId : undefined
                    "
                    :aria-multiselectable="
                        selectable ? isTrueish(multiple) : undefined
                    "
                    popover
                    @pointerleave="onMenuHoverLeave"
                    @keydown.tab.self="onEscape"
                    @keydown.escape.self="onEscape"
                    @keydown.enter.self.prevent="onEnter"
                    @keydown.space.self.prevent="onEnter"
                    @keydown.up.self.prevent="onUpPressed"
                    @keydown.down.self.prevent="onDownPressed"
                    @keydown.home.self="onHomePressed"
                    @keydown.end.self="onEndPressed">
                    <slot name="before" :toggle="togglePopover" />

                    <slot :toggle="togglePopover">
                        <template
                            v-for="option in normalizedOptions"
                            :key="option.key">
                            <template v-if="isGroupOption(option)">
                                <o-dropdown-item
                                    v-bind="option.item"
                                    decorative>
                                    <slot name="group" :group="option">
                                        <span>
                                            {{ option.item.label }}
                                        </span>
                                    </slot>
                                </o-dropdown-item>

                                <o-dropdown-item
                                    v-for="_option in option.options"
                                    v-bind="_option.item"
                                    :key="_option.key">
                                    <slot name="option" :option="_option">
                                        <span>
                                            {{ _option.item.label }}
                                        </span>
                                    </slot>
                                </o-dropdown-item>
                            </template>

                            <o-dropdown-item v-else v-bind="option.item">
                                <slot name="option" :option="option">
                                    <span> {{ option.item.label }} </span>
                                </slot>
                            </o-dropdown-item>
                        </template>
                    </slot>

                    <slot
                        v-if="!hasViableItems"
                        name="empty"
                        :toggle="togglePopover" />

                    <slot name="after" :toggle="togglePopover" />
                </component>
            </transition>
        </Teleport>
    </div>
</template>
