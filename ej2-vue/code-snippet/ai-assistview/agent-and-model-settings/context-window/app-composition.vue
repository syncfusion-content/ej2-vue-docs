<template>
  <div id="container">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      :prompt-request="onPromptRequest"
      prompt-placeholder="Type a message..."
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { AIAssistViewComponent as EjsAiassistview } from "@syncfusion/ej2-vue-interactive-chat";

const aiassist = ref(null);

const onPromptRequest = (args) => {
  setTimeout(() => {
    if (!aiassist.value) return;

    const defaultResponse =
      "The prompt input shows how much of the model's context window the conversation uses. Send a few more prompts and the indicator grows as the conversation gets longer.";
    aiassist.value.ej2Instances.addPromptResponse(defaultResponse);
  }, 1000);
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
