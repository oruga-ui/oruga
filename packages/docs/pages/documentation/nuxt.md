# Nuxt 3

Oruga doesn't provide an official Nuxt module, but you can install it in a Nuxt 3 application using Nuxt's plugin system. Nuxt automatically discovers plugins in the `plugins/` directory, so no manual registration is needed in `nuxt.config.ts`.

For more information about Nuxt plugins, see the [Nuxt 3 plugin documentation](https://nuxt.com/docs/3.x/guide/directory-structure/plugins).

## Create a Nuxt 3 project

Create a Nuxt 3 project and install its dependencies:

```bash
npx nuxi@latest init my-app
cd my-app
npm install
```

## Install Oruga

```bash
npm install @oruga-ui/oruga-next
```

## Register Oruga

Create `plugins/oruga.ts`:

```ts
import { createOruga } from "@oruga-ui/oruga-next";

export default defineNuxtPlugin((nuxtApp) => {
    nuxtApp.vueApp.use(createOruga());
});
```

This plugin is loaded automatically. Use a regular `oruga.ts` plugin so Oruga is installed for both server-side rendering and the client.

## Use components

Components are not registered globally by default. Import the components you need in your Vue single-file components:

```vue
<script setup lang="ts">
import { OButton } from "@oruga-ui/oruga-next";
</script>

<template>
    <OButton>Oruga is ready</OButton>
</template>
```

If you prefer global components, import their component plugins and register them on the Oruga instance:

```ts
import { Button, createOruga } from "@oruga-ui/oruga-next";

export default defineNuxtPlugin((nuxtApp) => {
    const oruga = createOruga();
    oruga.use(Button);
    nuxtApp.vueApp.use(oruga);
});
```

Register only the components you need to keep your bundle tree-shakeable. See the [Introduction](/documentation/#introduction) for more about component registration.

## Add a theme

Oruga has no styles by default. To use the Oruga theme, install it:

```bash
npm install @oruga-ui/theme-oruga
```

Add the stylesheet to `nuxt.config.ts`:

```ts
export default defineNuxtConfig({
    css: ["@oruga-ui/theme-oruga/style.css"],
});
```

Oruga's default icon pack is Material Design Icons. If your app uses the default icons, install the font package and add its stylesheet as well:

```bash
npm install @mdi/font
```

```ts
export default defineNuxtConfig({
    css: [
        "@oruga-ui/theme-oruga/style.css",
        "@mdi/font/css/materialdesignicons.min.css",
    ],
});
```

You can instead use your own styles or one of the other [available themes](/documentation/themes).

## Run the app

```bash
npm run dev
```

See the [configuration](/documentation/configuration) and [component documentation](/components/Button.html) for more options.
