# Testing

Oruga components read their defaults from a global Oruga instance. In an application this instance is created when you install the Oruga plugin. In a unit test there is usually no app, so you have to create the instance yourself. Without it, components silently fall back to their built-in defaults and ignore your config, and `useOruga()` throws `No Oruga instance available`.

## createTestingOruga {#createtestingoruga}

`createTestingOruga()` creates an Oruga instance, like the main plugin does, and activates it immediately. You don't have to mount an app first, so `useOruga()`, the [global config](/documentation/configuration) and the [programmatic components](/documentation/composables#components) work in any test. It takes the same optional config object as `createOruga()`.

```typescript
import { createTestingOruga } from "@oruga-ui/oruga-next";
```

### Global Setup

Register the instance once in a setup file, so it is available in every test. With [Vue Test Utils](https://test-utils.vuejs.org/) you can add it to the global mount plugins:

```typescript
// vitest.setup.ts
import { config } from "@vue/test-utils";
import { createTestingOruga } from "@oruga-ui/oruga-next";

config.global.plugins = [createTestingOruga()];
```

Then add the file to the `setupFiles` of your test runner:

```typescript
// vitest.config.ts
import { defineConfig } from "vitest/config";

export default defineConfig({
    test: {
        environment: "jsdom",
        setupFiles: ["./vitest.setup.ts"],
    },
});
```

The same approach works with other test runners.

### Per Test

To test with a custom config, create the instance in the test itself. The new instance becomes the active one globally, so create it in each test (or in `beforeEach`) to keep a custom config from leaking into other tests:

```typescript
import { mount } from "@vue/test-utils";
import { createTestingOruga, OButton } from "@oruga-ui/oruga-next";

it("uses the configured class", () => {
    const wrapper = mount(OButton, {
        global: {
            plugins: [
                createTestingOruga({ button: { rootClass: "my-button" } }),
            ],
        },
    });
    expect(wrapper.classes()).toContain("my-button");
});
```

## jsdom Limitations {#jsdom}

If you run your tests in a real browser (for example with Vitest browser mode, Playwright or Cypress), `createTestingOruga()` is all you need.

A simulated browser environment like [jsdom](https://github.com/jsdom/jsdom) does not implement every browser API Oruga relies on. When your tests run in jsdom, the following APIs have to be polyfilled or mocked, otherwise the affected components throw an error or do not open and close:

| API                                                                                                                                           | Used by                                                           |
| --------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `HTMLDialogElement.show()`, `showModal()` and `close()` ([jsdom#3294](https://github.com/jsdom/jsdom/issues/3294))                            | Dialog, Drawer                                                    |
| Popover API: `showPopover()`, `hidePopover()`, `togglePopover()` and `ToggleEvent` ([jsdom#3721](https://github.com/jsdom/jsdom/issues/3721)) | Collapse, Dropdown, Popover, Tooltip, Datepicker, Timepicker      |
| Web Animations API: `HTMLElement.animate()` ([jsdom#3041](https://github.com/jsdom/jsdom/issues/3041))                                        | Dialog, Drawer                                                    |
| `window.matchMedia()`                                                                                                                         | components with a `mobile-breakpoint`, e.g. Datepicker, Dialog    |
| `window.scrollTo()` is only a stub that logs "Not implemented"                                                                                | components that lock page scrolling, e.g. Dialog, Drawer, Loading |

You can find a minimal implementation of all of them in the [vitest.setup.ts](https://github.com/oruga-ui/oruga/blob/develop/packages/oruga/src/__tests__/vitest.setup.ts) of the Oruga repository, which you can copy into your own setup file. It is written for Vitest (`matchMedia` is mocked with `vi.fn()`), so adapt that part for other test runners. All polyfills are only installed if the API is missing, so they stay safe to keep when jsdom adds support later.
