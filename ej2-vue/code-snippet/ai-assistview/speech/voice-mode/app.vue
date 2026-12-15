<template>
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
</template>

<script>
import { AIAssistViewComponent } from "@syncfusion/ej2-vue-interactive-chat";

export default {
  components: {
    "ejs-aiassistview": AIAssistViewComponent,
  },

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
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
@import '@syncfusion/ej2-tailwind3-theme/styles/speech-to-text/index.css';
</style>
