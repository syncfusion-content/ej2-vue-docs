<template>
  <div id="container">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      css-class="permission-mode-aiassistview"
      :enable-permission-mode="true"
      prompt-placeholder="Type a message..."
      :prompt-request="onPromptRequest"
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
      "Permission modes control which tool actions run without asking. Choose Manual, Auto or Bypass in the permission button below the composer.";
    aiassist.value.ej2Instances.addPromptResponse(defaultResponse);
  }, 1000);
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
