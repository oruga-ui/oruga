<script setup>
import Base from "./base.vue";
import BaseCode from "./base.vue?raw";

import States from "./states.vue";
import StatesCode from "./states.vue?raw";

import Variants from "./variants.vue";
import VariantsCode from "./variants.vue?raw";

import Sizes from "./sizes.vue";
import SizesCode from "./sizes.vue?raw";

import Max from "./max.vue";
import MaxCode from "./max.vue?raw";

import Clearable from "./clearable.vue";
import ClearableCode from "./clearable.vue?raw";

import Text from "./text.vue";
import TextCode from "./text.vue?raw";

import Icons from "./icons.vue";
import IconsCode from "./icons.vue?raw";

import Templates from "./templates.vue";
import TemplatesCode from "./templates.vue?raw";
</script>

### Base

Use `v-model` to bind the rating, which is a number between `1` and the number of items. Each item is a native radio input, so the rating can also be submitted with a native form by setting the `name` prop.

::: info Accessibility Note

- **Name**: Give the rating an accessible name with the label of a [Field](/components/Field) or with `aria-label`. Each item is named by its text from `texts` or by its value.
- **Keyboard**: <kbd>Tab</kbd> moves focus to the selected item, or to the first item if nothing is rated. The arrow keys move focus to the next or previous item and select it. <kbd>Space</kbd> selects the focused item, or resets the rating when the item is already selected and `clearable` is set.
- **Labels**: Use `aria-item-label` to translate the names of the items and `aria-readonly-label` to translate the name of a read-only rating.

:::

<ExampleViewer :component="Base" :code="BaseCode" />

### States

Use the `disabled` prop to prevent any interaction. A `readonly` rating only displays a value, such as an average rating, and can display fractional values by partially filling an item. It is exposed as an image named by the field label followed by its value, which can be changed with the `aria-readonly-label` prop.

<ExampleViewer :component="States" :code="StatesCode" />

### Variants

Different styles can be achieved with the `variant` prop. The available values are defined by your theme. Do not rely on colour alone to convey meaning; add text or an icon as well.

<ExampleViewer :component="Variants" :code="VariantsCode" />

### Sizes

The component can be displayed in different sizes using the `size` prop. The available values are defined by your theme.

<ExampleViewer :component="Sizes" :code="SizesCode" />

### Max

The number of items, and therefore the highest possible rating, is set with the `max` prop. By default, five items are displayed.

<ExampleViewer :component="Max" :code="MaxCode" />

### Clearable

With the `clearable` prop, selecting the current rating again resets it to `0`.

<ExampleViewer :component="Clearable" :code="ClearableCode" />

### Score and Text

The `show-score` prop displays the rating value next to the items, formatted for the given `locale`. Alternatively, the `show-text` prop displays the text of the rating value from the `texts` prop. While an item is hovered, the score or text of the hovered item is shown. The `texts` are also used as the accessible names of the items.

<ExampleViewer :component="Text" :code="TextCode" />

### Icons

The icon of the items can be changed with the `icon` and `icon-pack` props.

<ExampleViewer :component="Icons" :code="IconsCode" />

### Templates

The text next to the items can be customised with the default slot. It receives the displayed rating `value` and its formatted `text` as slot props, and is rendered even if neither `show-score` nor `show-text` is set.

<ExampleViewer :component="Templates" :code="TemplatesCode" />
