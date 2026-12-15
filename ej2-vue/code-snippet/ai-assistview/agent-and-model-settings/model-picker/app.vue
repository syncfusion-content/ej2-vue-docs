<template>
  <div id="container">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      :models="models"
      selected-model="gpt-4o-mini"
      :prompt-request="onPromptRequest"
      prompt-placeholder="Type a message..."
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
      models: [
        { id: "gpt-4o-mini", name: "GPT-4o mini", description: "Fast, low-cost model for everyday questions.", contextWindow: 128000 },
        { id: "gpt-4o", name: "GPT-4o", description: "Stronger model for longer, detailed answers.", contextWindow: 128000 },
        { id: "o3-mini", name: "o3-mini", description: "Reasoning model for step-by-step analysis.", contextWindow: 200000, reasoning: true },
        { id: "gemini-2.5-flash", name: "Gemini 2.5 Flash", description: "Fast model with a large context window.", contextWindow: 1000000 },
      ],
    };
  },

  methods: {
    onPromptRequest(args) {
      setTimeout(() => {
        const defaultResponse =
          "The model picker lets you choose the model that answers your next prompt. Each model shows its description and context window.";
        this.$refs.aiassist.ej2Instances.addPromptResponse(defaultResponse);
      }, 1000);
    },
  },
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
