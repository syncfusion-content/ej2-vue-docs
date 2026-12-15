<template>
  <div class="connector-aiassistview">
    <ejs-aiassistview
      id="aiAssistView"
      ref="aiassist"
      prompt-placeholder="Type @ for connectors"
      :connectors="connectors"
      :mcp-servers="mcpServers"
      :allow-custom-connectors="true"
      :custom-connector-add="onCustomConnectorAdd"
      :prompt-request="onPromptRequest"
    />
  </div>
</template>

<script setup>
import { ref } from "vue";
import { AIAssistViewComponent as EjsAiassistview } from "@syncfusion/ej2-vue-interactive-chat";

const aiassist = ref(null);

const connectors = [
  {
    id: "clock",
    name: "World clock",
    description: "Local time in any IANA time zone",
    status: "connected",
    enabled: true,
    tools: [
      { id: "get_local_time", description: "Current date and time in an IANA time zone.", permission: "allow" },
    ],
  },
];

const mcpServers = [
  {
    id: "deepwiki",
    name: "DeepWiki",
    url: "https://mcp.deepwiki.com/mcp",
    description: "Documentation of public GitHub repositories",
  },
];

const onCustomConnectorAdd = (args) => {
  args.status = "connected";
};

const onPromptRequest = (args) => {
  setTimeout(() => {
    if (!aiassist.value) return;

    aiassist.value.ej2Instances.addPromptResponse(
      "Type @ in the prompt to pick a connector. The connectors in this view are the World clock and DeepWiki."
    );
  }, 1000);
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/ai-assistview/index.css';
</style>
