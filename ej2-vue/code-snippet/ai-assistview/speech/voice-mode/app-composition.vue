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

<script setup>
import { ref } from "vue";
import { AIAssistViewComponent as EjsAiassistview } from "@syncfusion/ej2-vue-interactive-chat";

const aiassist = ref(null);

const voiceSettings = { enable: true, language: "en-US", speechRate: 1, silenceTimeout: 1200 };

const onPromptRequest = (args) => {
  setTimeout(() => {
    if (!aiassist.value) return;

    const response = "Voice mode listens, sends what you said when you pause, and then answers aloud.";
    aiassist.value.ej2Instances.addPromptResponse(response);
  }, 1000);
};

const onVoiceModeChange = (args) => {
  console.log(args.payload.active ? "Voice mode started" : "Voice mode ended");
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
@import '@syncfusion/ej2-tailwind3-theme/styles/speech-to-text/index.css';
</style>
