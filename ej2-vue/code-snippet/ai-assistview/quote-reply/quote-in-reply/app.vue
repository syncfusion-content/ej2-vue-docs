<template>
  <div class="quote-reply-aiassistview">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      :prompt-request="onPromptRequest"
      :prompt-suggestions="promptSuggestions"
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
      promptSuggestions: ["How do I quote part of an answer?"],
    };
  },

  methods: {
    onPromptRequest(args) {
      setTimeout(() => {
        const defaultResponse =
          "Quote reply lets you select part of an answer and quote it in your next prompt. Select the text, then choose Quote in reply or press Alt+Q.";
        this.$refs.aiassist.ej2Instances.addPromptResponse(defaultResponse, true);
      }, 1000);
    },
  },
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
