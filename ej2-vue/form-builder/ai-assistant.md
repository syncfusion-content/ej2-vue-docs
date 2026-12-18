---
layout: post
title: AI Assistant in Vue Form Builder | Syncfusion
description: Learn how to configure and enable the AI Assistant in the Vue Form Builder to generate and customize forms using natural language.
platform: ej2-vue
control: AI Assistant
documentation: ug
domainurl: ##DomainURL##
---

# AI Assistant in Vue Form Builder component

The AI Assistant supports natural-language form creation and modification in the Form Builder. Users can describe the form they need, review the generated results, and iteratively refine the form using follow-up prompts, reducing manual configuration.

The AI Assistant is an optional, injectable feature that keeps the default Form Builder bundle focused and allows applications to enable AI capabilities only when needed. Users are responsible for integrating their AI service to process prompt requests and return generated results.

![Form Builder design canvas](./images/form-builder-ai.png)

After enabling and injecting the AI Assistant module, users can open the AI Assistant from the design toolbar and enter a prompt. The AI service processes the request and automatically updates the Form Builder, enabling users to create and refine forms using natural language.

## Enable the AI Assistant

Inject the `AIAssistance` module before creating the Form Builder component, and set `aiAssistantSettings.enable` to to **true** to enable the AI Assistant. The AI Assistant button appears in the design toolbar when both conditions are met.

> The AI Assistant can be opened in either design or preview mode. The event argument's `source` property identifies the mode from which the request was initiated.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/form-builder/ai-assistant-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/form-builder/ai-assistant-cs1/app.vue %}
{% endhighlight %}
{% endtabs %}

In the above code, **getAIResponse** is a user-defined method that sends requests to an AI service and receives the generated responses.

## Configure the assistant

Use `aiAssistantSettings` to customize the AI Assistant interface. These settings allow users to configure the prompt placeholder, suggested prompts, predefined prompt-response pairs, banner template, and toolbar behavior.

The following example demonstrates how to configure suggested prompts to help users get started with common form creation requests:

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
<template>
  <ejs-formbuilder :aiAssistantSettings="aiAssistantSettings"></ejs-formbuilder>
</template>

<script setup>
import { ref } from "vue";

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
</script>
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
  <ejs-formbuilder :aiAssistantSettings="aiAssistantSettings"></ejs-formbuilder>
</template>

<script>
export default {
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
  }
};
</script>
{% endhighlight %}
{% endtabs %}

### Configuration options

| Option | Purpose |
|---|---|
| `enable` | Enables or disables the AI Assistant feature. |
| `placeholder` | Sets the placeholder text shown in the input area. |
| `promptSuggestions` | Displays suggested natural-language prompts. |
| `prompts` | Provides predefined prompt and response pairs. |
| `bannerTemplate` | Customizes the banner content shown by the assistant. |
| `headerToolbarSettings` | Customizes the header toolbar. |
| `promptToolbarSettings` | Customizes the prompt editor toolbar. |
| `responseToolbarSettings` | Customizes the response toolbar. |
| `stopRespondingClick` | Handles cancellation of an active AI request. |

Use prompt suggestions for common scenarios, such as creating a registration form or adding contact details. Use predefined prompts when the application needs known examples or demonstration responses.

## Handle AI prompt requests

The `aiAssistantPromptRequest` event is raised when an author submits a prompt. Use the event to connect the assistant to your AI service, validate the request, and return a response.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
<template>
  <ejs-formbuilder
    :aiAssistantSettings="{ enable: true }"
    :aiAssistantPromptRequest="onPromptRequest">
  </ejs-formbuilder>
</template>

<script setup>
function onPromptRequest(args) {
  console.log(args.prompt);
  console.log(args.source);
}
</script>
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
  <ejs-formbuilder
    :aiAssistantSettings="{ enable: true }"
    :aiAssistantPromptRequest="onPromptRequest">
  </ejs-formbuilder>
</template>

<script>
export default {
  methods: {
    onPromptRequest(args) {
      console.log(args.prompt);
      console.log(args.source);
    }
  }
};
</script>
{% endhighlight %}
{% endtabs %}

The event arguments provide:

- `prompt`: the submitted natural-language prompt.
- `request`: the underlying prompt request.
- `source`: `build` or `preview`, which identifies where the assistant was opened.

### Connect the assistant to an AI service

The following example shows the application flow. Implement `getAIResponse` using the API used by your application.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
<template>
  <ejs-formbuilder
    ref="formObj"
    :aiAssistantSettings="{ enable: true }"
    :aiAssistantPromptRequest="onPromptRequest">
  </ejs-formbuilder>
</template>

<script setup>
import { ref } from "vue";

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
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
<template>
  <ejs-formbuilder
    ref="formObj"
    :aiAssistantSettings="{ enable: true }"
    :aiAssistantPromptRequest="onPromptRequest">
  </ejs-formbuilder>
</template>

<script>
export default {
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
{% endhighlight %}
{% endtabs %}

Use the event's `source` value to load a generated schema in build mode or fill preview form data in preview mode.

### Response behavior

Use `addAIPromptResponse` to return text or an object to the hosted assistant. The optional `isFinalUpdate` argument indicates whether the response is complete. Set `hideDialog` to `true` when the assistant dialog should close after the response is added.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
const builder = formObj.value;
builder.addAIPromptResponse("The form is updated.", true, true);
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
const builder = this.$refs.formObj;
builder.addAIPromptResponse("The form is updated.", true, true);
{% endhighlight %}
{% endtabs %}
