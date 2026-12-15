<template>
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
</template>

<script setup>
import { ref } from "vue";
import { AIAssistViewComponent as EjsAiassistview } from "@syncfusion/ej2-vue-interactive-chat";

const aiassist = ref(null);

const onPromptRequest = (args) => {
  setTimeout(() => {
    if (!aiassist.value) return;

    const defaultResponse =
      "Start a conversation, then open the history panel to return to an earlier one. Conversations are kept for this session.";
    aiassist.value.ej2Instances.addPromptResponse(defaultResponse);
  }, 1000);
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
