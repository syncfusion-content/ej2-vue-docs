<template>
  <div class="citations-aiassistview">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      :prompt-request="onPromptRequest"
      :show-citations="true"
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
      promptSuggestions: ["How do promises work in JavaScript?"],
    };
  },

  methods: {
    onPromptRequest(args) {
      setTimeout(() => {
        const defaultResponse =
          "A promise is a value that may not be ready yet. It starts pending, then becomes fulfilled or rejected [1]. then runs on success and catch runs on failure [2].";
        this.$refs.aiassist.ej2Instances.addPromptResponse(defaultResponse, true, {
          sources: [
            {
              title: "Using promises",
              url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises",
              domain: "developer.mozilla.org",
              snippet: "A promise is pending until it is fulfilled or rejected.",
            },
            {
              title: "Promise.prototype.then()",
              url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then",
              domain: "developer.mozilla.org",
              snippet: "then and catch handle fulfillment and rejection.",
            },
          ],
        });
      }, 1000);
    },
  },
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
