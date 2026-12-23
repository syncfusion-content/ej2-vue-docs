<template>
  <div class="math-aiassistview">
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
      promptSuggestions: ["Derive the quadratic formula"],
      libraryLoaders: {
        katex: () => System.import("katex"),
      },
    };
  },

  methods: {
    onPromptRequest(args) {
      setTimeout(() => {
        const defaultResponse =
          "The quadratic formula gives the roots of $ax^2 + bx + c = 0$:\n\n$$\nx = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}\n$$";
        this.$refs.aiassist.ej2Instances.addPromptResponse(defaultResponse, true);
      }, 1000);
    },
  },
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
