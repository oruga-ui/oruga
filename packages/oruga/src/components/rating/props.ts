import type { ComponentClass } from "@/types";
import type { AriaAttributes, InputHTMLAttributes } from "vue";

/**
 * Native `<input type="radio">` attributes exposed as typed component props,
 * including all `aria-*` attributes.
 */
export type RatingNativeProps = {
    /** Same as native required */
    required?: InputHTMLAttributes["required"];
    /** Same as native form */
    form?: InputHTMLAttributes["form"];
} & AriaAttributes;

export type RatingProps = {
    /** Override existing theme classes completely */
    override?: boolean;
    /** The rating value, use v-model to make it two-way binding */
    modelValue?: number;
    /** Number of rating items, which is the highest possible rating */
    max?: number;
    /** Icon name of the rating items */
    icon?: string;
    /**
     * Icon pack to use
     * @values mdi, fa, fas and any other custom icon pack
     */
    iconPack?: string;
    /**
     * Color variant of the filled rating items
     * @values primary, info, success, warning, danger, and any other custom color
     */
    variant?: string;
    /**
     * Size of the control
     * @values small, medium, large
     */
    size?: string;
    /** Same as native disabled */
    disabled?: boolean;
    /** Display the rating without allowing to change it, fractional values are partially filled */
    readonly?: boolean;
    /** Allow to reset the rating to 0 by selecting the current value again */
    clearable?: boolean;
    /** Show the rating value next to the items */
    showScore?: boolean;
    /** Show the text of the rating value from `texts` next to the items */
    showText?: boolean;
    /** Texts describing each rating value, they are also used as accessible names of the items */
    texts?: string[];
    /** Number format locale of the score */
    locale?: string | string[];
    /** Same as native name, groups the native inputs. Default is a uuid. */
    name?: string;
    /**
     * Accessibility label of the rating items without a text in `texts`.
     * A string can use the `{value}` placeholder for the item value, a function receives the value.
     */
    ariaItemLabel?: string | ((value: string) => string);
    /**
     * Accessibility label of a read-only rating.
     * A string can use the `{value}` placeholder for the formatted rating value and `{max}` for the number of items,
     * a function receives the formatted rating value.
     */
    ariaReadonlyLabel?: string | ((value: string) => string);
} & RatingClasses;

// class props (will not be displayed in the docs)
export type RatingClasses = Partial<{
    /** Class of the root element */
    rootClass: ComponentClass;
    /** Class of the root element with size */
    sizeClass: ComponentClass;
    /** Class of the root element with variant */
    variantClass: ComponentClass;
    /** Class of the root element when disabled */
    disabledClass: ComponentClass;
    /** Class of the root element when read-only */
    readonlyClass: ComponentClass;
    /** Class of the element wrapping the items */
    itemsClass: ComponentClass;
    /** Class of the item elements */
    itemClass: ComponentClass;
    /** Class of the item elements when filled */
    itemActiveClass: ComponentClass;
    /** Class of the native radio input elements */
    inputClass: ComponentClass;
    /** Class of the item icon elements */
    iconClass: ComponentClass;
    /** Class of the icon element which fills an item partially for a fractional value */
    iconPartialClass: ComponentClass;
    /** Class of the text element showing the score or the text */
    textClass: ComponentClass;
}>;
