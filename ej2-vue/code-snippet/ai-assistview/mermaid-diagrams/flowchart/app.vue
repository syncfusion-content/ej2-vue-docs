<template>
  <div class="diagrams-aiassistview">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      :prompt-request="onPromptRequest"
      :prompt-suggestions="promptSuggestions"
      :library-loaders="libraryLoaders"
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
      promptSuggestions: ["Draw a CI/CD pipeline as a flowchart"],
      libraryLoaders: {
        mermaid: () => System.import("mermaid"),
      },
    };
  },

  methods: {
    onPromptRequest(args) {
      setTimeout(() => {
        const defaultResponse =
          "A CI/CD pipeline runs each stage in order:\n\n```mermaid\nflowchart LR\n    A[Commit] --> B[Build]\n    B --> C{Tests pass?}\n    C -->|Yes| D[Deploy]\n    C -->|No| E[Fix and retry]\n```";
        this.$refs.aiassist.ej2Instances.addPromptResponse(defaultResponse, true);
      }, 1000);
    },
  },
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
