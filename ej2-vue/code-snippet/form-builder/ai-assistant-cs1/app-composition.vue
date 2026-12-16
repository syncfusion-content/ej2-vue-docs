<template>
  <ejs-formbuilder
    ref="formObj"
    :aiAssistantSettings="aiAssistantSettings"
    :aiAssistantPromptRequest="onPromptRequest">
  </ejs-formbuilder>
</template>

<script setup>
import { provide, ref } from "vue";
import { FormBuilder, AIAssistance } from "@syncfusion/ej2-form-builder";
import {
  FormBuilderComponent as EjsFormbuilder,
  FormBuilderPlugin
} from "@syncfusion/ej2-vue-form-builder";

FormBuilder.Inject(AIAssistance);
provide("FormBuilderPlugin", [FormBuilderPlugin]);

const aiAssistantSettings = ref({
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
});

const formObj = ref(null);

async function onPromptRequest(args) {
  const response = await getAIResponse(args.prompt);
  const builder = formObj.value;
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
}

async function getAIResponse(_prompt) {
  throw new Error("Implement this function using your AI service.");
}
</script>
