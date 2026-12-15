<template>
  <div id="container">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      :agent-mode-settings="agentModeSettings"
      :prompt-request="onPromptRequest"
      prompt-placeholder="Type a message..."
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { AIAssistViewComponent as EjsAiassistview } from "@syncfusion/ej2-vue-interactive-chat";

const aiassist = ref(null);

const agentModeSettings = {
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
};

const onPromptRequest = (args) => {
  setTimeout(() => {
    if (!aiassist.value) return;

    const defaultResponse =
      "Agent modes choose how the assistant handles a prompt. Ask answers questions, Plan researches an approach before changes, and Agent carries out tasks.";
    aiassist.value.ej2Instances.addPromptResponse(defaultResponse);
  }, 1000);
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
