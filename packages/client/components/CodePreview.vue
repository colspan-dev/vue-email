<script setup lang="ts">
import pretty from 'pretty'
import { createHighlighterCore } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'
import html from 'shiki/langs/html.mjs'
import palenight from 'shiki/themes/material-theme-palenight.mjs'

const props = defineProps<{
  code: string
}>()

const highlighter = await createHighlighterCore({
  themes: [palenight],
  langs: [html],
  engine: createJavaScriptRegexEngine(),
})

const source = computed(() => highlighter.codeToHtml(pretty(props.code), {
  lang: 'html',
  theme: 'material-theme-palenight',
}))
</script>

<template>
  <div class="code-preview">
    <div class="code-preview__source" v-html="source" />
  </div>
</template>

<style lang="scss" scoped>
.code-preview {
  :deep(pre) {
    word-wrap: break-word;
    overflow: scroll;
    padding: 8px;
    font-size: 14px;
    height: calc(100vh - 13rem);
  }
}
</style>
