<template>
  <div class="split-view-aiassistview">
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
          "Split view opens up to six conversations side by side. Drag a conversation from the history panel onto the chat area to open it in a new pane.";
        this.$refs.aiassist.ej2Instances.addPromptResponse(defaultResponse);
      }, 1000);
    },
  },
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
