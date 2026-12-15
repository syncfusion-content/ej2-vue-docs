<template>
  <div class="mention-aiassistview">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      prompt-placeholder="Type @ for connectors or / for skills"
      :skills="skills"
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

  data() {
    return {
      skills: [
        {
          id: "explain",
          name: "Explain simply",
          description: "Explains a topic for a newcomer.",
          instructions: "Explain for a beginner: short sentences, no jargon, one everyday analogy and one concrete example.",
        },
        {
          id: "code-review",
          name: "Code reviewer",
          description: "Reviews code for bugs, security and readability.",
          instructions: "Review the code: list issues by severity (bug, security, readability) with a fixed snippet for each.",
        },
      ],
    };
  },

  methods: {
    onPromptRequest(args) {
      setTimeout(() => {
        const mentions = args.mentions && args.mentions.length ? args.mentions.join(", ") : "none";
        this.$refs.aiassist.ej2Instances.addPromptResponse("Mentions in this prompt: " + mentions + ".");
      }, 1000);
    },
  },
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
