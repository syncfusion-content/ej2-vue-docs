import Vue from 'vue';
import { AIAssistViewPlugin } from "@syncfusion/ej2-vue-interactive-chat";
Vue.use(AIAssistViewPlugin);

new Vue({
	el: '#app',
	template: `
  <div class="telemetry-aiassistview">
    <ejs-aiassistview id='aiAssistView' ref='aiassist' promptPlaceholder='Type a message...' :showResponseMetrics='true' :promptRequest='onPromptRequest'></ejs-aiassistview>
  </div>
`,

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

});
