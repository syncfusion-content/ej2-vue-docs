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

<script setup>
import { ref } from "vue";
import { AIAssistViewComponent as EjsAiassistview } from "@syncfusion/ej2-vue-interactive-chat";

const aiassist = ref(null);
const promptSuggestions = ["Draw a CI/CD pipeline as a flowchart"];
const libraryLoaders = {
  mermaid: () => System.import("mermaid"),
};

const onPromptRequest = (args) => {
  setTimeout(() => {
    if (!aiassist.value) return;

    const defaultResponse =
      "A CI/CD pipeline runs each stage in order:\n\n```mermaid\nflowchart LR\n    A[Commit] --> B[Build]\n    B --> C{Tests pass?}\n    C -->|Yes| D[Deploy]\n    C -->|No| E[Fix and retry]\n```";
    aiassist.value.ej2Instances.addPromptResponse(defaultResponse, true);
  }, 1000);
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
