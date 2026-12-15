<template>
  <div class="checkpoints-aiassistview">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      :prompt-request="onPromptRequest"
      :checkpoint-restore="onCheckpointRestore"
      :show-checkpoints="true"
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
      readme: "Welcome to Trailhop\n\nTrailhop helps you find hiking trails near you, plan routes with friends and track your progress.",
      snapshots: {},
      snapshotCount: 0,
      promptSuggestions: ["Rewrite the title of the README"],
    };
  },

  methods: {
    applyEdit(writer, change, text) {
      const before = this.readme;
      this.snapshotCount += 1;
      const id = "readme-" + this.snapshotCount;
      this.$set(this.snapshots, id, before);
      writer.addCheckpoint("Before: " + change, id);
      this.readme = text;
      writer.addDiff({ path: "README.md", before: before, after: text });
    },

    onPromptRequest(args) {
      const writer = args.responseWriter;
      if ((args.prompt || "").toLowerCase().indexOf("title") !== -1) {
        this.applyEdit(
          writer,
          "rewrite the title",
          "Trailhop\n\nFind hiking trails near you, plan routes with friends and track your progress."
        );
      }
      setTimeout(() => {
        writer.addPromptResponse(
          "I rewrote the title of the README. Choose Restore on the checkpoint to put the previous text back.",
          true
        );
      }, 1000);
    },

    onCheckpointRestore(args) {
      const saved = this.snapshots[args.checkpointId];
      if (saved === undefined) {
        args.cancel = true;
        return;
      }
      this.readme = saved;
    },
  },
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
