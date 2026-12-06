<script
    setup
    lang="ts"
    generic="
        T extends object | typeof File,
        IsMultiple extends boolean = false
    ">
import { computed, ref, useAttrs, useTemplateRef, watch } from "vue";

import { getDefault } from "@/utils/config";
import { File } from "@/utils/ssr";
import { isDefined, isTrueish } from "@/utils/helpers";
import { defineClasses, useInputHandler } from "@/composables";

import { injectField, mergeFieldAttrs } from "../field/fieldInjection";

import type { UploadProps, UploadNativeProps } from "./props";

type ModelValue = UploadProps<T, IsMultiple>["modelValue"];

/**
 * Upload one or more files.
 * @displayName Upload
 * @style _upload.scss
 */
defineOptions({
    isOruga: true,
    name: "OUpload",
    configField: "upload",
    inheritAttrs: false,
});

const props = withDefaults(
    defineProps<
        UploadProps<T, IsMultiple> &
            // eslint-disable-next-line vue/prop-name-casing -- aria-* keys in UploadNativeProps are @vue-ignore'd (not Vue props, just typed fallthrough attrs)
            /* @vue-ignore */ UploadNativeProps
    >(),
    {
        override: undefined,
        modelValue: undefined,
        // multiple: false,
        variant: () => getDefault("upload.variant"),
        disabled: false,
        expanded: () => getDefault("upload.expanded", false),
        accept: undefined,
        dragDrop: false,
        native: true,
        useHtml5Validation: () => getDefault("useHtml5Validation", true),
        customValidity: "",
    },
);

const emits = defineEmits<{
    /**
     * modelValue prop two-way binding
     * @param value {object | object[] | File | File[]} - updated modelValue prop
     */
    "update:model-value": [value: ModelValue];
    /**
     * Oversized files from one selection or drop, in selection order
     * @param files {File[]} - files exceeding maxFileSize
     */
    "file-size-rejected": [files: File[]];
    /**
     * on input focus event
     * @param event {Event} - native event
     */
    focus: [event: Event];
    /**
     * on input blur event
     * @param event {Event} - native event
     */
    blur: [event: Event];
    /**
     * on input invalid event
     * @param event {Event} - native event
     */
    invalid: [event: Event];
}>();

defineSlots<{
    /**
     * Default content
     * @param click {(event: Event): void} - click handler, only needed if a button is used
     */
    default?(props: { click: (event: Event) => void }): void;
    /** Additional slot before the dragzone */
    before?(): void;
    /** Additional slot after the dragzone */
    after?(): void;
}>();

const inputRef = useTemplateRef("inputElement");

// use form input functionality
const { checkHtml5Validity, isValid, setBlur, setFocus } = useInputHandler(
    inputRef,
    props,
    emits,
);

// inject parent field component if used inside one
const { parentField } = injectField();

const vmodel = defineModel<ModelValue>({ default: undefined });

const dragDropFocus = ref(false);

/**
 * When v-model is changed:
 * 1. Reset interna input file value
 * 2. If it's invalid, validate again.
 */
watch(vmodel, (value) => {
    if (!value || (Array.isArray(value) && value.length === 0))
        if (inputRef.value) inputRef.value.value = "";
    if (!isValid.value && !props.dragDrop) checkHtml5Validity();
});

/**
 * Listen change event on input type 'file',
 * emit 'input' event and validate
 */
function onFileChange(event: Event | DragEvent): void {
    if (props.disabled) return;
    if (props.dragDrop) updateDragDropFocus(false);
    const value =
        (event.target as HTMLInputElement).files ||
        (event as DragEvent).dataTransfer?.files ||
        [];
    // no file selected
    if (value.length === 0) {
        if (!vmodel.value) return;
        if (props.native) vmodel.value = undefined;
    }

    const multiple = isTrueish(props.multiple);
    if (!multiple && props.dragDrop && value.length !== 1) return;

    const maxSize = props.maxFileSize;
    const accepted: File[] = [];
    let oversized: File[] | undefined;
    for (const file of value) {
        if (isDefined(maxSize) && file.size > maxSize)
            (oversized ??= []).push(file);
        else if (checkType(file)) accepted.push(file);
    }

    // The picker submits its current batch, not the accumulated model.
    const input = inputRef.value;
    if (
        isDefined(maxSize) &&
        input &&
        event.currentTarget === input &&
        accepted.length !== value.length
    ) {
        if (accepted.length && typeof DataTransfer === "function") {
            const transfer = new DataTransfer();
            for (const file of accepted) transfer.items.add(file);
            if (!Reflect.set(input, "files", transfer.files)) clearInput();
        } else clearInput();
    }
    let validate = !props.dragDrop;

    if (multiple) {
        if (props.native || accepted.length || !oversized) {
            vmodel.value = (
                !props.native && Array.isArray(vmodel.value)
                    ? [...vmodel.value, ...accepted]
                    : accepted
            ) as ModelValue;
        }
    } else if (accepted.length) {
        vmodel.value = accepted[0] as ModelValue;
    } else if (vmodel.value) {
        vmodel.value = undefined;
        clearInput();
    } else {
        clearInput();
        validate = true;
    }

    if (oversized) emits("file-size-rejected", oversized);
    if (validate) checkHtml5Validity();
}

/** Reset file input value */
function clearInput(): void {
    if (inputRef.value) inputRef.value.value = "";
}

/** Listen drag-drop to update internal variable */
function updateDragDropFocus(focus: boolean): void {
    if (!props.disabled) dragDropFocus.value = focus;
}

/** Check the file against the `accept` list the same way the native input does */
function checkType(file: File): boolean {
    if (!props.accept) return true;
    const types = props.accept
        .split(",")
        .map((type) => type.trim().toLowerCase())
        .filter((type) => !!type);
    if (types.length === 0) return true;

    const name = file.name.toLowerCase();
    // mime types are case-insensitive
    const mimeType = file.type.toLowerCase();
    return types.some((type) => {
        // file extension, e.g. `.pdf`
        if (type.startsWith(".")) return name.endsWith(type);
        // any subtype, e.g. `image/*`
        if (type.endsWith("/*")) return mimeType.startsWith(type.slice(0, -1));
        // exact mime type, e.g. `image/svg+xml`
        return mimeType === type;
    });
}

/**
 * Open the file dialog from the keyboard.
 * A click on the drag zone reaches the input through the surrounding label,
 * but the Enter and Space keys do not.
 */
function openFileDialog(): void {
    if (props.disabled) return;
    inputRef.value?.click();
}

function onClick(event: Event): void {
    if (props.disabled) return;
    // click input only if not drag and drop is used
    if (props.dragDrop) return;

    event.preventDefault();
    if (inputRef.value) inputRef.value.click();
}

// #region --- Computed Component Classes ---

const attrs = useAttrs();

const inputBind = computed(() =>
    mergeFieldAttrs(parentField?.value?.inputAttrs, attrs),
);

const rootClasses = defineClasses(
    ["rootClass", "o-upload"],
    [
        "expandedClass",
        "o-upload--expanded",
        null,
        computed(() => props.expanded),
    ],
    [
        "disabledClass",
        "o-upload--disabled",
        null,
        computed(() => props.disabled),
    ],
    [
        "variantClass",
        "o-upload--",
        computed(() => props.variant),
        computed(() => !!props.variant),
    ],
);

const dragzoneClasses = defineClasses(
    ["dragzoneClass", "o-upload__dragzone"],
    [
        "dragzoneHoveredClass",
        "o-upload__dragzone--hovered",
        null,
        computed(() => dragDropFocus.value),
    ],
);

const inputClasses = defineClasses(["inputClass", "o-upload__input"]);

// #endregion --- Computed Component Classes ---

// #region --- Expose Public Functionalities ---

/** expose functionalities for programmatic usage */
defineExpose({
    checkHtml5Validity,
    focus: setFocus,
    blur: setBlur,
    value: vmodel,
});

// #endregion  --- Expose Public Functionalities ---
</script>

<template>
    <label data-oruga="upload" :class="rootClasses">
        <slot name="before" />

        <template v-if="!dragDrop">
            <slot :click="onClick" />
        </template>

        <div
            v-else
            role="button"
            :tabindex="disabled ? undefined : 0"
            :aria-disabled="disabled || undefined"
            :class="dragzoneClasses"
            @pointerenter="updateDragDropFocus(true)"
            @pointerleave="updateDragDropFocus(false)"
            @dragover.prevent="updateDragDropFocus(true)"
            @dragleave.prevent="updateDragDropFocus(false)"
            @dragenter.prevent="updateDragDropFocus(true)"
            @drop.prevent="onFileChange"
            @keydown.enter.self.prevent="openFileDialog"
            @keydown.space.self.prevent="openFileDialog">
            <slot :click="onClick" />
        </div>

        <slot name="after" />

        <input
            ref="inputElement"
            type="file"
            data-oruga-input="file"
            :class="inputClasses"
            :multiple="props.multiple"
            :accept="accept"
            :disabled="disabled"
            v-bind="inputBind"
            @change="onFileChange" />
    </label>
</template>
