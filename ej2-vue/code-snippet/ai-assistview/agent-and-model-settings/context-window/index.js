import Vue from "vue";
import { AIAssistViewPlugin } from "@syncfusion/ej2-vue-interactive-chat";
Vue.use(AIAssistViewPlugin);

new Vue({
  el: "#app",
  template: `
  <div id="container">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      :prompt-request="onPromptRequest"
      prompt-placeholder="Type a message..."
    />
  </div>
  `,
  methods: {
    onPromptRequest(args) {
      setTimeout(() => {
        const defaultResponse =
          "The prompt input shows how much of the model's context window the conversation uses. Send a few more prompts and the indicator grows as the conversation gets longer.";
        this.$refs.aiassist.ej2Instances.addPromptResponse(defaultResponse);
      }, 1000);
    },
  },
});
