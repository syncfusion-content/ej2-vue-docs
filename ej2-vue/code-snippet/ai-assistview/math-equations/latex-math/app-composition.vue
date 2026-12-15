<template>
  <div class="math-aiassistview">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      :prompt-request="onPromptRequest"
      :prompt-suggestions="promptSuggestions"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { AIAssistViewComponent as EjsAiassistview } from "@syncfusion/ej2-vue-interactive-chat";

const aiassist = ref(null);
const promptSuggestions = ["Derive the quadratic formula"];

const onPromptRequest = (args) => {
  setTimeout(() => {
    if (!aiassist.value) return;

    const defaultResponse =
      "The quadratic formula gives the roots of $ax^2 + bx + c = 0$:\n\n$$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$$";
    aiassist.value.ej2Instances.addPromptResponse(defaultResponse, true);
  }, 1000);
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
