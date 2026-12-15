<template>
  <div class="thinking-aiassistview">
    <ejs-aiassistview
      id='aiAssistView'
      ref='aiassist'
      promptPlaceholder='Type a message...'
      :showReasoning='true'
      :showToolCalls='true'
      reasoningEffort='medium'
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
    const response = 'Ship the bug fix first. Confirm the corrected behavior, then refactor behind tests so the cleanup does not reopen the issue.';
    aiassist.value.addPromptResponse(response, true, {
      reasoning: '- The bug fix is small and blocks users.\n- A refactor carries more risk before the fix is verified.',
      reasoningDurationMs: 3200
    });
  }, 1000);
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
