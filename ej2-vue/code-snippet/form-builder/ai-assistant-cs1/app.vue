<template>
  <ejs-formbuilder
    ref="formObj"
    :aiAssistantSettings="aiAssistantSettings"
    :aiAssistantPromptRequest="onPromptRequest">
  </ejs-formbuilder>
</template>

<script>
import { FormBuilder, AIAssistance } from "@syncfusion/ej2-form-builder";
import {
  FormBuilderComponent,
  FormBuilderPlugin
} from "@syncfusion/ej2-vue-form-builder";

FormBuilder.Inject(AIAssistance);

export default {
  name: "App",
  provide: {
    FormBuilderPlugin: [FormBuilderPlugin]
  },
  components: {
    "ejs-formbuilder": FormBuilderComponent
  },
  data() {
    return {
      aiAssistantSettings: {
        enable: true,
        placeholder: "Create a customer feedback form",
        promptSuggestions: [
          "Create a registration form",
          "Add contact details and consent fields"
        ],
        prompts: [
          {
            prompt: "Create a login form",
            response: "A login form with email, password, and submit fields"
          }
        ]
      }
    };
  },
  methods: {
    async onPromptRequest(args) {
      const response = await this.getAIResponse(args.prompt);
      const builder = this.$refs.formObj;
      if (!builder) {
        throw new Error("Form Builder component is not available.");
      }

      if (args.source === "build") {
        builder.setSchema(response);
        builder.addAIPromptResponse("The form is updated.", true, true);
      } else {
        builder.setPreviewFormData(response);
        builder.addAIPromptResponse("The form is filled.", true, true);
      }
    },
    async getAIResponse(_prompt) {
      throw new Error("Implement this method using your AI service.");
    }
  }
};
</script>
