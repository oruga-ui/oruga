<script setup lang="ts">
import { computed, nextTick, ref, useAttrs, useId, useTemplateRef } from "vue";

import OIcon from "../icon/Icon.vue";

import { getDefault } from "@/utils/config";
import {
    bound,
    isDefined,
    isRootAttr,
    resolvePlaceholder,
    splitObject,
} from "@/utils/helpers";
import { defineClasses } from "@/composables";

import { injectField, mergeFieldAttrs } from "../field/fieldInjection";

import type { ClassBinding } from "@/types";
import type { RatingProps, RatingNativeProps } from "./props";

type ModelValue = RatingProps["modelValue"];

/**
 * A rating input to rate something with a number of icons, or to display a rating.
 * @displayName Rating
 * @style _rating.scss
 */
defineOptions({
    isOruga: true,
    name: "ORating",
    configField: "rating",
    inheritAttrs: false,
});

const props = withDefaults(
    defineProps<
        RatingProps &
            // eslint-disable-next-line vue/prop-name-casing -- aria-* keys in RatingNativeProps are @vue-ignore'd (not Vue props, just typed fallthrough attrs)
            /* @vue-ignore */ RatingNativeProps
    >(),
    {
        override: undefined,
        modelValue: undefined,
        max: () => getDefault("rating.max", 5),
        icon: () => getDefault("rating.icon", "star"),
        iconPack: () => getDefault("rating.iconPack"),
        variant: () => getDefault("rating.variant"),
        size: () => getDefault("rating.size"),
        disabled: false,
        readonly: false,
        clearable: false,
        showScore: false,
        showText: false,
        texts: undefined,
        locale: () => getDefault("locale"),
        name: () => useId(),
        ariaItemLabel: () => getDefault("rating.ariaItemLabel", "{value}"),
        ariaReadonlyLabel: () =>
            getDefault("rating.ariaReadonlyLabel", "{value} of {max}"),
    },
);

const emits = defineEmits<{
    /**
     * modelValue prop two-way binding
     * @param value {number} - updated modelValue prop
     */
    // eslint-disable-next-line vue/no-unused-emit-declarations -- emitted by defineModel
    "update:model-value": [value: ModelValue];
    /**
     * on rating change event, when the user selects or resets a rating
     * @param value {number} - selected rating value
     */
    change: [value: number];
    /**
     * on rating focus event
     * @param event {Event} - native event
     */
    focus: [event: Event];
    /**
     * on rating blur event
     * @param event {Event} - native event
     */
    blur: [event: Event];
}>();

defineSlots<{
    /**
     * Override the text next to the items, default is the score or the text of the rating value
     * @param value {number} - the displayed rating value
     * @param text {string} - the score or the text of the displayed rating value
     */
    default?(props: { value: number; text: string }): void;
}>();

const itemsRef = useTemplateRef("itemsElement");

// inject parent field component if used inside one
const { parentField } = injectField();

const vmodel = defineModel<ModelValue>({ default: undefined });

/** the rating values of the items */
const items = computed(() =>
    Array.from(
        { length: Math.max(Math.floor(props.max), 0) },
        (_, idx) => idx + 1,
    ),
);

const isInteractive = computed(() => !props.disabled && !props.readonly);

/** the item value previewed while the pointer hovers it */
const hoverValue = ref<number>();

/** the rating value shown by the items, which is the hovered value while previewing */
const displayValue = computed(() => {
    const value =
        isInteractive.value && isDefined(hoverValue.value)
            ? hoverValue.value
            : Number(vmodel.value);
    return Number.isNaN(value) ? 0 : bound(value, 0, items.value.length);
});

/** the item which is only partially filled by a fractional rating value */
const partialItem = computed(() =>
    displayValue.value % 1 > 0 ? Math.ceil(displayValue.value) : undefined,
);

const partialStyle = computed(() => ({
    width: `${Math.round((displayValue.value % 1) * 100)}%`,
}));

const formattedValue = computed(() =>
    new Intl.NumberFormat(props.locale).format(displayValue.value),
);

/** the score or the text of the displayed rating value */
const text = computed(() => {
    if (props.showScore)
        return displayValue.value > 0 ? formattedValue.value : "";
    if (props.showText)
        return props.texts?.[Math.round(displayValue.value) - 1] ?? "";
    return "";
});

function itemLabel(value: number): string {
    return (
        props.texts?.[value - 1] ??
        resolvePlaceholder(props.ariaItemLabel, value) ??
        String(value)
    );
}

const readonlyLabel = computed(() =>
    resolvePlaceholder(
        props.ariaReadonlyLabel,
        formattedValue.value,
    )?.replaceAll("{max}", String(items.value.length)),
);

function setValue(value: number): void {
    vmodel.value = value;
    emits("change", value);
}

function resetValue(): void {
    // stop previewing the item under the pointer to show the reset
    hoverValue.value = undefined;
    setValue(0);
}

/**
 * Selecting the checked radio again does not trigger a change event,
 * so a click on the checked item resets the rating.
 */
function onClick(value: number): void {
    if (props.clearable && value === vmodel.value) resetValue();
}

/** The space key does not click a checked radio, so it resets the rating here. */
function onSpace(value: number, event: KeyboardEvent): void {
    if (!props.clearable || value !== vmodel.value) return;
    // prevent a browser which clicks the checked radio from resetting it twice
    event.preventDefault();
    resetValue();
}

function onPointerenter(value: number): void {
    if (isInteractive.value) hoverValue.value = value;
}

function onPointerleave(): void {
    hoverValue.value = undefined;
}

function isInsideItems(target: EventTarget | null): boolean {
    return target instanceof Node && !!itemsRef.value?.contains(target);
}

/** focus moving between the items does not focus or blur the rating */
function onFocusin(event: FocusEvent): void {
    if (isInsideItems(event.relatedTarget)) return;
    if (parentField.value) parentField.value.setFocus(true);
    emits("focus", event);
}

function onFocusout(event: FocusEvent): void {
    if (isInsideItems(event.relatedTarget)) return;
    if (parentField.value) parentField.value.setFocus(false);
    emits("blur", event);
}

/** Focus the checked item, or the first item if none is checked. */
function setFocus(): void {
    nextTick(() => {
        const input =
            itemsRef.value?.querySelector<HTMLInputElement>("input:checked") ??
            itemsRef.value?.querySelector<HTMLInputElement>("input");
        input?.focus();
    });
}

// #region --- Attributes ---

/** native attributes which are bound to the radio inputs */
const INPUT_ATTRS = ["required", "form"];

const attrs = useAttrs();

/**
 * Split the fallthrough attributes:
 * `class`, `style` and `data-*` stay on the root element,
 * native input attributes go to the radio inputs
 * and everything else goes to the element wrapping the items.
 */
const ratingAttrs = computed(() => {
    const [root, others] = splitObject(attrs, isRootAttr);
    const [input, rest] = splitObject(others, (key) =>
        INPUT_ATTRS.includes(key),
    );
    return { root, input, items: rest };
});

const itemsId = useId();

/**
 * An interactive rating is a radio group named by the parent field.
 * A read-only rating is an image named by the parent field followed by its value,
 * which is read from its own `aria-label` by referencing itself.
 */
const itemsBind = computed(() => {
    if (!props.readonly)
        return {
            role: "radiogroup",
            ...mergeFieldAttrs(
                parentField.value?.inputAttrs,
                ratingAttrs.value.items,
            ),
        };

    const id = (ratingAttrs.value.items.id as string | undefined) ?? itemsId;
    const fieldAttrs = parentField.value
        ? { "aria-labelledby": `${parentField.value.labelId} ${id}` }
        : undefined;

    return {
        id,
        role: "img",
        "aria-label": readonlyLabel.value,
        ...mergeFieldAttrs(fieldAttrs, ratingAttrs.value.items),
    };
});

// #endregion --- Attributes ---

// #region --- Computed Component Classes ---

const rootClasses = defineClasses(
    ["rootClass", "o-rating"],
    [
        "sizeClass",
        "o-rating--",
        computed(() => props.size),
        computed(() => !!props.size),
    ],
    [
        "variantClass",
        "o-rating--",
        computed(() => props.variant),
        computed(() => !!props.variant),
    ],
    [
        "disabledClass",
        "o-rating--disabled",
        null,
        computed(() => props.disabled),
    ],
    [
        "readonlyClass",
        "o-rating--readonly",
        null,
        computed(() => props.readonly),
    ],
);

const itemsClasses = defineClasses(["itemsClass", "o-rating__items"]);

const itemClasses = defineClasses(["itemClass", "o-rating__item"]);

const itemActiveClasses = defineClasses([
    "itemActiveClass",
    "o-rating__item--active",
]);

function itemAppliedClasses(value: number): ClassBinding[] {
    const activeClasses =
        value <= displayValue.value ? itemActiveClasses.value : [];

    return [...itemClasses.value, ...activeClasses];
}

const inputClasses = defineClasses(["inputClass", "o-rating__input"]);

const iconClasses = defineClasses(["iconClass", "o-rating__icon"]);

const iconPartialClasses = defineClasses(
    ["iconClass", "o-rating__icon"],
    ["iconPartialClass", "o-rating__icon--partial"],
);

const textClasses = defineClasses(["textClass", "o-rating__text"]);

// #endregion --- Computed Component Classes ---

// #region --- Expose Public Functionalities ---

/** expose functionalities for programmatic usage */
defineExpose({ focus: setFocus, value: vmodel });

// #endregion --- Expose Public Functionalities ---
</script>

<template>
    <div data-oruga="rating" :class="rootClasses" v-bind="ratingAttrs.root">
        <div
            ref="itemsElement"
            :class="itemsClasses"
            v-bind="itemsBind"
            @pointerleave="onPointerleave"
            @focusin="onFocusin"
            @focusout="onFocusout">
            <component
                :is="readonly ? 'span' : 'label'"
                v-for="value in items"
                :key="value"
                :class="itemAppliedClasses(value)"
                @pointerenter="onPointerenter(value)">
                <input
                    v-if="!readonly"
                    type="radio"
                    data-oruga-input="rating"
                    :class="inputClasses"
                    :name="name"
                    :value="value"
                    :checked="value === vmodel"
                    :disabled="disabled"
                    :aria-label="itemLabel(value)"
                    v-bind="ratingAttrs.input"
                    @click="onClick(value)"
                    @change="setValue(value)"
                    @keydown.space="onSpace(value, $event)" />

                <o-icon
                    :class="iconClasses"
                    :icon="icon"
                    :pack="iconPack"
                    :size="size" />

                <o-icon
                    v-if="value === partialItem"
                    :class="iconPartialClasses"
                    :style="partialStyle"
                    :icon="icon"
                    :pack="iconPack"
                    :size="size" />
            </component>
        </div>

        <span v-if="$slots.default || text" :class="textClasses">
            <slot :value="displayValue" :text="text">{{ text }}</slot>
        </span>
    </div>
</template>
