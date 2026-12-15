<template>
  <div class="telemetry-aiassistview">
    <ejs-aiassistview
      id='aiAssistView'
      ref='aiassist'
      promptPlaceholder='Type a message...'
      :showResponseMetrics='true'
      :promptRequest='onPromptRequest'>
    </ejs-aiassistview>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { AIAssistViewComponent as EjsAiassistview } from '@syncfusion/ej2-vue-interactive-chat';

const aiassist = ref(null);

const onPromptRequest = (args) => {
  setTimeout(() => {
    const response = 'Response metrics show how long this answer took and how many tokens it used.';
    aiassist.value.addPromptResponse(response, true, {
      usage: { inputTokens: 120, cachedInputTokens: 0, outputTokens: 48, reasoningTokens: 0 },
      timing: { durationMs: 1250, ttftMs: 320, streamMs: 930 }
    });
  }, 1000);
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
