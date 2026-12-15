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
<script>
import { AIAssistViewComponent } from '@syncfusion/ej2-vue-interactive-chat';

export default {
  components: {
    'ejs-aiassistview': AIAssistViewComponent
  },
  methods: {
    onPromptRequest: function (args) {
      setTimeout(() => {
        let defaultAiassist = this.$refs.aiassist.ej2Instances;
        let response = 'Response metrics show how long this answer took and how many tokens it used.';
        defaultAiassist.addPromptResponse(response, true, {
          usage: { inputTokens: 120, cachedInputTokens: 0, outputTokens: 48, reasoningTokens: 0 },
          timing: { durationMs: 1250, ttftMs: 320, streamMs: 930 }
        });
      }, 1000);
    }
  }
}
</script>
<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
