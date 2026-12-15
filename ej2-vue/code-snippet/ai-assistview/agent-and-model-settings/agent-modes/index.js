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
      :agent-mode-settings="agentModeSettings"
      :prompt-request="onPromptRequest"
      prompt-placeholder="Type a message..."
    />
  </div>
  `,
  data() {
    return {
      agentModeSettings: {
        enable: true,
        selectedMode: "Ask",
        customAgents: [
          {
            id: "writer",
            name: "Writer",
            description: "Drafts and edits text.",
            instructions: "Answer as a careful technical writer.",
          },
        ],
      },
    };
  },

  methods: {
    onPromptRequest(args) {
      setTimeout(() => {
        const defaultResponse =
          "Agent modes choose how the assistant handles a prompt. Ask answers questions, Plan researches an approach before changes, and Agent carries out tasks.";
        this.$refs.aiassist.ej2Instances.addPromptResponse(defaultResponse);
      }, 1000);
    },
  },
});
