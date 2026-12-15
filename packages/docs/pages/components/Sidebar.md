---
title: Sidebar
---

[//]: # "This file is generated and should not be edited by hand!"

# ~~Sidebar~~

<section class="odocs-head">

> **Deprecated** Since v0.15.0 - use the `ODrawer` component instead

::: warning Deprecated
This component is deprecated since v0.14.8 and will be removed. Use the [Drawer](/components/Drawer) component instead.
:::

The **Sidebar** component is a content container overlay which can be toggled to appear from the left, right, top, or bottom edge of the viewport.
For example, the component can be used to show an overlay for navigation, shopping carts, and more.

</section>

<section class="odocs-examples">

## Examples

<example-sidebar />

</section>

<section class="odocs-specs">

## Sidebar Component

> A sidebar to use as overlay.

```html
<o-sidebar></o-sidebar>
```

### Props

| Prop name        | Description                                                                                                                                                                                                                                                                                                | Type                                                               | Values                                                     | Default                                                                                                                                                       |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| active           | Whether sidebar is active or not, use v-model:active to make it two-way binding                                                                                                                                                                                                                            | boolean                                                            | -                                                          | <code style='white-space: nowrap; padding: 0;'>false</code>                                                                                                   |
| animation        | Custom animation (transition name)                                                                                                                                                                                                                                                                         | string                                                             | -                                                          | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>sidebar: {<br>&nbsp;&nbsp;animation: undefined<br>}</code>        |
| ariaLabel        | Accessibility aria-label to name the sidebar, used as the dialog name when shown with an overlay                                                                                                                                                                                                           | string                                                             | -                                                          | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>sidebar: {<br>&nbsp;&nbsp;ariaLabel: undefined<br>}</code>        |
| closeOnEscape    | Close when pressing escape key                                                                                                                                                                                                                                                                             | boolean                                                            | -                                                          | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>sidebar: {<br>&nbsp;&nbsp;closeOnEscape: true<br>}</code>         |
| closeOnOutside   | Close when clicked outside of the panel                                                                                                                                                                                                                                                                    | boolean                                                            | -                                                          | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>sidebar: {<br>&nbsp;&nbsp;closeOnOutside: true<br>}</code>        |
| component        | Component to be injected.<br/>Close the component by emitting a 'close' event — `$emit('close')`                                                                                                                                                                                                           | Component                                                          | -                                                          |                                                                                                                                                               |
| events           | Events to be binded to the injected component                                                                                                                                                                                                                                                              | object                                                             | -                                                          |                                                                                                                                                               |
| fullheight       | Show sidebar in fullheight                                                                                                                                                                                                                                                                                 | boolean                                                            | -                                                          | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>sidebar: {<br>&nbsp;&nbsp;fullheight: false<br>}</code>           |
| fullwidth        | Show sidebar in fullwidth                                                                                                                                                                                                                                                                                  | boolean                                                            | -                                                          | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>sidebar: {<br>&nbsp;&nbsp;fullwidth: false<br>}</code>            |
| inline           | Display the Sidebar inline                                                                                                                                                                                                                                                                                 | boolean                                                            | -                                                          | <code style='white-space: nowrap; padding: 0;'>false</code>                                                                                                   |
| mobile           | Override layout for small screens                                                                                                                                                                                                                                                                          | "expanded" \| "fullheight" \| "fullwidth" \| "hidden" \| "reduced" | `expanded`, `reduced`, `fullwidth`, `fullheight`, `hidden` | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>sidebar: {<br>&nbsp;&nbsp;mobile: undefined<br>}</code>           |
| mobileBreakpoint | Mobile breakpoint as `max-width` value                                                                                                                                                                                                                                                                     | string                                                             | -                                                          | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>sidebar: {<br>&nbsp;&nbsp;mobileBreakpoint: undefined<br>}</code> |
| overlay          | Show an overlay background                                                                                                                                                                                                                                                                                 | boolean                                                            | -                                                          | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>sidebar: {<br>&nbsp;&nbsp;overlay: false<br>}</code>              |
| override         | Override existing theme classes completely                                                                                                                                                                                                                                                                 | boolean                                                            | -                                                          |                                                                                                                                                               |
| position         | Sidebar position                                                                                                                                                                                                                                                                                           | "bottom" \| "left" \| "right" \| "top"                             | `top`, `right`, `bottom`, `left`                           | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>sidebar: {<br>&nbsp;&nbsp;position: "left"<br>}</code>            |
| props            | Props to be binded to the injected component                                                                                                                                                                                                                                                               | object                                                             | -                                                          |                                                                                                                                                               |
| scrollLock       | Prevents background scrolling while open.<br/>`clip` clips the page at the viewport and hides the body scrollbar via `overflow: hidden`.<br/>`keep` keeps an inert scrollbar via `position: fixed` to prevent layout shift, which may break some layouts.<br/>`off` does not prevent background scrolling. | "clip" \| "keep" \| "off"                                          | `clip`, `keep`, `off`                                      | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>sidebar: {<br>&nbsp;&nbsp;scrollLock: "keep"<br>}</code>          |
| teleport         | Append the component to another part of the DOM.<br/>Set `true` to append the component to the body.<br/>In addition, any CSS selector string or an actual DOM node can be used.                                                                                                                           | boolean \| object \| string                                        | -                                                          | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>sidebar: {<br>&nbsp;&nbsp;teleport: false<br>}</code>             |
| trapFocus        | Trap focus inside the sidebar                                                                                                                                                                                                                                                                              | boolean                                                            | -                                                          | <div><small>From <b>config</b>:</small></div><code style='white-space: nowrap; padding: 0;'>sidebar: {<br>&nbsp;&nbsp;trapFocus: true<br>}</code>             |

### Events

| Event name    | Properties                                | Description                      |
| ------------- | ----------------------------------------- | -------------------------------- |
| update:active | **value** `boolean` - updated active prop | active prop two-way binding      |
| close         | **event** `Event` - native event          | on active state changes to false |

### Slots

| Name    | Description                                        | Bindings                                                                     |
| ------- | -------------------------------------------------- | ---------------------------------------------------------------------------- |
| default | Sidebar default content, default is component prop | **close** `(...args: [] \| [Event]): void` - function to close the component |

</section>

<section class="odocs-classes">

## Class Inspector

<inspector-sidebar />

</section>

<section class="odocs-style">

## Sass Variables

<div class="theme-oruga">

> Current theme ➜ _[Oruga](https://github.com/oruga-ui/theme-oruga)_

| SASS Variable                     | Default                               |
| --------------------------------- | ------------------------------------- |
| $sidebar-zindex                   | map.get(vars.$zindex, "fixed")        |
| $sidebar-overlay-background-color | h.useVar( "overlay-background-color") |
| $sidebar-overlay-zindex           | map.get(vars.$zindex, "overlay")      |
| $sidebar-content-zindex           | map.get(vars.$zindex, "sidebar")      |
| $sidebar-content-max-width        | 50vw                                  |
| $sidebar-content-max-height       | 50vh                                  |
| $sidebar-content-box-shadow       | h.useVar("overlay-box-shadow")        |
| $sidebar-content-background-color | h.useVar( "control-background-color") |
| $sidebar-content-border-radius    | h.useVar("border-radius")             |
| $sidebar-content-border-width     | h.useVar("control-border-width")      |
| $sidebar-content-border-style     | solid                                 |
| $sidebar-content-border-color     | h.useVar("control-border-color")      |

See ➜ 📄 [SCSS file](https://github.com/oruga-ui/theme-oruga/tree/main/src/assets/scss/components/_sidebar.scss)

</div>
<div class="theme-bulma">

> Current theme ➜ _[Bulma](https://github.com/oruga-ui/theme-bulma)_

| SASS Variable                        | Default                                                                                             |
| ------------------------------------ | --------------------------------------------------------------------------------------------------- |
| $sidebar-z                           | 40                                                                                                  |
| $sidebar-width                       | 260px                                                                                               |
| $sidebar-height                      | 260px                                                                                               |
| $sidebar-mobile-width                | 80px                                                                                                |
| $sidebar-colors                      | dv.$colors                                                                                          |
| $sidebar-background-background-color | hsla( #{css.getVar("scheme-h")}, #{css.getVar("scheme-s")}, #{css.getVar("scheme-invert-l")}, 0.86) |
| $sidebar-shadow                      | css.getVar("shadow")                                                                                |

See ➜ 📄 [SCSS file](https://github.com/oruga-ui/theme-bulma/tree/main/src/assets/scss/components/_sidebar.scss)

</div>
<div class="theme-bootstrap">

> Current theme ➜ _[Bootstrap](https://github.com/oruga-ui/theme-bootstrap)_

| SASS Variable           | Default |
| ----------------------- | ------- |
| $sidebar-reduced-width  | 10rem   |
| $sidebar-reduced-height | 10vh    |

See ➜ 📄 [SCSS file](https://github.com/oruga-ui/theme-bootstrap/tree/main/src/assets/scss/components/_sidebar.scss)

</div>
<div class="theme-tailwind">

> Current theme ➜ _[Tailwind](https://github.com/oruga-ui/theme-tailwind)_

| SASS Variable | Default |
| ------------- | ------- |

See ➜ 📄 [SCSS file](https://github.com/oruga-ui/theme-tailwind/tree/main/src/assets/scss/components/_sidebar.scss)

</div>

</section>
