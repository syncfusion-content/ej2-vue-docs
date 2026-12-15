import Vue from "vue";
import { AIAssistViewPlugin } from "@syncfusion/ej2-vue-interactive-chat";
Vue.use(AIAssistViewPlugin);

new Vue({
  el: "#app",
  template: `
  <div class="conversation-history-aiassistview">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      :show-conversation-history="true"
      conversation-storage="Memory"
      prompt-placeholder="Type a message..."
      :prompt-request="onPromptRequest"
    />
  </div>
  `,
  methods: {
    onPromptRequest(args) {
      setTimeout(() => {
        const defaultResponse =
          "Start a conversation, then open the history panel to return to an earlier one. Conversations are kept for this session.";
        this.$refs.aiassist.ej2Instances.addPromptResponse(defaultResponse);
      }, 1000);
    },
  },
});
