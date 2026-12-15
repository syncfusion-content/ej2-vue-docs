import Vue from "vue";
import { AIAssistViewPlugin } from "@syncfusion/ej2-vue-interactive-chat";
Vue.use(AIAssistViewPlugin);

new Vue({
  el: "#app",
  template: `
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
  `,
  data() {
    return {
      connectors: [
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
      ],

      mcpServers: [
        {
          id: "deepwiki",
          name: "DeepWiki",
          url: "https://mcp.deepwiki.com/mcp",
          description: "Documentation of public GitHub repositories",
        },
      ],
    };
  },

  methods: {
    onCustomConnectorAdd(args) {
      args.status = "connected";
    },

    onPromptRequest(args) {
      setTimeout(() => {
        this.$refs.aiassist.ej2Instances.addPromptResponse(
          "Type @ in the prompt to pick a connector. The connectors in this view are the World clock and DeepWiki."
        );
      }, 1000);
    },
  },
});
