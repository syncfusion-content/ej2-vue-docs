<template>
  <div id="container">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      :provider="provider"
      prompt-placeholder="Type a message..."
    />
  </div>
</template>

<script>
import { AIAssistViewComponent, CallbackTransport, createTextFile } from "@syncfusion/ej2-vue-interactive-chat";

export default {
  components: {
    "ejs-aiassistview": AIAssistViewComponent,
  },

  data() {
    return {
      // The provider answers each prompt by sending text and two generated files to the response.
      provider: new CallbackTransport((_request, sink) => {
        const notes = createTextFile({
          format: "md",
          filename: "meeting-notes.md",
          content: "# Meeting notes\n\n- Agenda: review the release plan\n- Action: send the summary to the team",
        });
        const tasks = createTextFile({
          format: "csv",
          filename: "action-items.csv",
          content: "id,task,owner\n1,Review release plan,Ana\n2,Send summary,Ben",
        });
        if (typeof notes === "string" || typeof tasks === "string") {
          sink.error(typeof notes === "string" ? notes : tasks);
          sink.finish("error");
          return;
        }
        sink.text("I created the meeting notes and the action items. Select a file card to open it in the preview pane.");
        sink.file({ name: notes.name, mimeType: notes.mimeType, size: notes.size, url: notes.url });
        sink.file({ name: tasks.name, mimeType: tasks.mimeType, size: tasks.size, url: tasks.url });
        sink.finish("complete");
      }),
    };
  },
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
