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

<script setup>
import { ref } from "vue";
import { AIAssistViewComponent as EjsAiassistview } from "@syncfusion/ej2-vue-interactive-chat";

const readme = ref(
  "Welcome to Trailhop\n\nTrailhop helps you find hiking trails near you, plan routes with friends and track your progress."
);
const snapshots = {};
let snapshotCount = 0;
const promptSuggestions = ["Rewrite the title of the README"];

const applyEdit = (writer, change, text) => {
  const before = readme.value;
  snapshotCount += 1;
  const id = "readme-" + snapshotCount;
  snapshots[id] = before;
  writer.addCheckpoint("Before: " + change, id);
  readme.value = text;
  writer.addDiff({ path: "README.md", before: before, after: text });
};

const onPromptRequest = (args) => {
  const writer = args.responseWriter;
  if ((args.prompt || "").toLowerCase().indexOf("title") !== -1) {
    applyEdit(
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
};

const onCheckpointRestore = (args) => {
  const saved = snapshots[args.checkpointId];
  if (saved === undefined) {
    args.cancel = true;
    return;
  }
  readme.value = saved;
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
