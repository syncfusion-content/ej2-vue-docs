<template>
  <div class="primitive-prompt-input">
    <div class="demo-chat">
      <div class="demo-thread" aria-live="polite">
        <div v-for="(text, index) in messages" :key="index" class="demo-msg" data-role="user">{{ text }}</div>
      </div>
      <!-- specifies the tag for render the Prompt Input primitive -->
      <div ref="prompt"></div>
    </div>
    <p>Status: {{ status }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { PromptInputPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

const prompt = ref(null);
const messages = ref([]);
const status = ref('Ready');
let promptInput = null;

onMounted(() => {
  promptInput = new PromptInputPrimitive({
    placeholder: 'Ask about this quarter\'s numbers',
    allowAttachments: true,
    maxAttachments: 5,
    showCounter: true,
    maxLength: 400,
    toolbarItems: [
      { id: 'web', text: 'Search', iconCss: 'e-icons e-search', tooltip: 'Search the web', toggle: true }
    ],
    beforeSend: (args) => {
      const text = args.payload.text;
      messages.value = messages.value.concat(text);
      status.value = 'Submitted';
      setTimeout(() => {
        status.value = 'Ready';
      }, 1000);
    },
    beforeStop: () => {
      status.value = 'Ready';
    }
  });
  promptInput.appendTo(prompt.value);
});

onBeforeUnmount(() => {
  promptInput.destroy();
});
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/primitives/index.css';
</style>
