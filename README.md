<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./hero-dark.png">
  <img src="./hero-light.png" alt="Colspan / Vue Email — Unstyled Vue components for building and rendering HTML emails">
</picture>

<h1 align="center">Vue Email Components</h1>

<p align="center">Unstyled Vue 3.5 components for building and rendering HTML emails.<br>Maintained by <a href="https://colspan.dev">Colspan</a>.</p>

<p align="center">
  <a href="#install">Install</a>
  ·
  <a href="#use">Quick Start</a>
  ·
  <a href="#components">Components</a>
  ·
  <a href="#client">Preview Client</a>
  ·
  <a href="https://github.com/colspan-dev/colspan">Colspan Editor</a>
</p>

## Why Vue Email

Writing email HTML by hand means wrestling with nested `<table>` layouts, inline styles, and inconsistent client rendering. `@colspan/vue-email-components` gives you composable Vue primitives that render to clean, email-ready HTML and plain text:

- **14 unstyled email primitives** — `MHtml`, `MContainer`, `MRow`, `MColumn`, `MButton`, and more, ready to style with your own inline styles
- **SSR & browser rendering** — async `render` for Node.js SSR and `renderBrowser` for client-side rendering
- **HTML + plain-text output** — automatically generates table-based HTML alongside a plain-text fallback
- **Built-in Nuxt preview client** — inspect Desktop preview alongside `Vue`, `HTML`, and `Text` source, and send test emails over SMTP

## Install

Requires Vue 3.5+ and Node.js 20+ for SSR.

```bash
pnpm add @colspan/vue-email-components
```

> Migrating from `@mysigmail/vue-email-components`? Replace the package and update your imports. If you relied on the synchronous browser renderer in `v0.2.x`, use `renderBrowser`. In `v0.3.0`, `render` is async and supports server-side rendering.

## Use

### Email template (`Local`)

```html
<script setup>
import {
  MBody,
  MButton,
  MContainer,
  MHead,
  MHeading,
  MHtml,
  MPreview,
  MText,
} from '@colspan/vue-email-components'

defineProps({
  name: String,
  ctaUrl: String,
})
</script>

<template>
  <MHtml>
    <MHead />
    <MPreview>Welcome to Colspan</MPreview>
    <MBody style="background-color: #ffffff; font-family: sans-serif;">
      <MContainer style="padding: 24px;">
        <MHeading as="h1">Hi {{ name }},</MHeading>
        <MText>Your workspace is ready.</MText>
        <MButton :href="ctaUrl" style="background-color: #111113; color: #ffffff; padding: 12px 20px;">
          Open Workspace
        </MButton>
      </MContainer>
    </MBody>
  </MHtml>
</template>
```

### Global registration

```js
import { createApp } from 'vue'
import App from './App.vue'
import VueEmail from '@colspan/vue-email-components'

createApp(App).use(VueEmail).mount('#app')
```

### Render to HTML

```js
import { render } from '@colspan/vue-email-components'
import YourEmail from './YourEmail.vue'

const html = await render(YourEmail, {
  name: 'Anton',
  ctaUrl: 'https://colspan.dev',
})
```

## Components

- [MBody](./packages/components/src/body)
- [MButton](./packages/components/src/button)
- [MColumn](./packages/components/src/column)
- [MContainer](./packages/components/src/container)
- [MHead](./packages/components/src/head)
- [MHeading](./packages/components/src/heading)
- [MHr](./packages/components/src/hr)
- [MHtml](./packages/components/src/html)
- [MImage](./packages/components/src/img)
- [MLink](./packages/components/src/link)
- [MPreview](./packages/components/src/preview)
- [MRow](./packages/components/src/row)
- [MSection](./packages/components/src/section)
- [MText](./packages/components/src/text)

## Client

Use the local Nuxt client to preview example emails and inspect their Vue, HTML, and plain-text source.

### Install

Uses Node.js 24.24.0 (`.nvmrc` / [Volta](https://volta.sh/)) and pnpm 10.29.2.

```bash
git clone https://github.com/colspan-dev/vue-email.git
cd vue-email
pnpm install --frozen-lockfile
```

### Environment

Set these variables to enable local test sends over SMTP.

```bash
NUXT_EMAIL_HOST= # The hostname of the SMTP server used to send emails.
NUXT_EMAIL_PORT= # The port of the SMTP server.
NUXT_EMAIL_USER= # The username used to authenticate on the SMTP server.
NUXT_EMAIL_PASSWORD= # The password used to authenticate on the SMTP server.
```

### Run

```bash
pnpm run dev
```

### Development

Add a `.vue` file to `packages/client/emails` to preview a new template.

## Visual Email Builder

Looking for a visual drag-and-drop email builder instead of writing templates in code? Check out **[Colspan](https://github.com/colspan-dev/colspan)** — our open-source, self-hosted email builder with 78 ready-to-use blocks and responsive HTML export at [colspan.dev](https://colspan.dev).

## Support & Sponsors

If you find this project useful, you can support development via PayPal:

[![Donate via PayPal](https://img.shields.io/badge/donate-PayPal-blue.svg?style=popout&logo=paypal)](https://paypal.me/antongithub)

<p>
  <a href="https://mysigmail.com">
    <img src=".github/assets/MySigMail.svg" alt="MySigMail">
  </a>
</p>

## Credits

Inspired by [react-email](https://github.com/resendlabs/react-email).

## License

MIT

Copyright (c) 2023-present, [Anton Reshetov](https://github.com/antonreshetov).
