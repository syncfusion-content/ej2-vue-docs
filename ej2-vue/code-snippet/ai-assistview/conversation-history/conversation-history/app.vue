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

<script>
import { AIAssistViewComponent } from "@syncfusion/ej2-vue-interactive-chat";

export default {
  components: {
    "ejs-aiassistview": AIAssistViewComponent,
  },

  methods: {
    onPromptRequest(args) {
      setTimeout(() => {
        const defaultResponse =
          "Start a conversation, then open the history panel to return to an earlier one. Conversations are kept for this session.";
        this.$refs.aiassist.ej2Instances.addPromptResponse(defaultResponse);
      }, 1000);
    },
  },
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
