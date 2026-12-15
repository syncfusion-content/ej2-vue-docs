import Vue from "vue";
import { AIAssistViewPlugin } from "@syncfusion/ej2-vue-interactive-chat";
Vue.use(AIAssistViewPlugin);

new Vue({
  el: "#app",
  template: `
  <div class="voice-mode-aiassistview">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      prompt-placeholder="Type a message..."
      :voice-settings="voiceSettings"
      :voice-mode-change="onVoiceModeChange"
      :prompt-request="onPromptRequest"
    />
  </div>
  `,
  data() {
    return {
      voiceSettings: { enable: true, language: "en-US", speechRate: 1, silenceTimeout: 1200 },
    };
  },

  methods: {
    onPromptRequest(args) {
      setTimeout(() => {
        const response = "Voice mode listens, sends what you said when you pause, and then answers aloud.";
        this.$refs.aiassist.ej2Instances.addPromptResponse(response);
      }, 1000);
    },

    onVoiceModeChange(args) {
      console.log(args.payload.active ? "Voice mode started" : "Voice mode ended");
    },
  },
});
