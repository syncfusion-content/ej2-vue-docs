---
layout: post
title: Getting Started with Vue 2 AI AssistView | Syncfusion®
description: Learn how to set up a Vue 2 project with Vue CLI and the Syncfusion Vue AI AssistView component, with a basic Options API example.
platform: ej2-vue
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Getting Started with Vue 2 AI AssistView

This article provides a step-by-step guide for setting up a Vue 2 project using [Vue-CLI](https://cli.vuejs.org/) and integrating the Syncfusion<sup style="font-size:70%">&reg;</sup> Vue AI AssistView component.

## Prerequisites

| Requirement | Version |
|-------------|---------|
| Vue | 2.6 or higher |
| Node.js | 16.0.0 or above |

### Vue supported versions

| Vue version | Minimum Syncfusion Vue AI AssistView version |
| ------------- | ------------------------------------------- |
|[Vue v2.7](https://blog.vuejs.org/posts/vue-2-7-naruto) | 20.3.47 and above |
|[Vue v3.0](https://blog.vuejs.org/posts/vue-3-as-the-new-default) | 19.2.44 and above |

### Browser support

| Browser | Supported versions |
|---|---|
| Chrome | Latest |
| Firefox | Latest |
| Opera | Latest |
| Edge | 13+ |
| Internet Explorer (IE) | 11+ |
| Safari | 9+ |
| iOS Safari | 9+ |
| Android Browser / Chrome for Android | 4.4+ |
| Windows Mobile | IE 11+ |

## Setup the Vue 2 project

Easily set up a Vue 2 application using Vue CLI, which provides a reliable development environment, a streamlined project structure, and optimized builds compared to older setup tools. For detailed steps, refer to the Vue CLI [installation instructions](https://cli.vuejs.org/guide/installation.html).

To create a new Vue 2 application, run the following commands based on your preferred package manager:

```bash
npm install -g @vue/cli
vue create quickstart
```

or

```bash
yarn global add @vue/cli
vue create quickstart
```

During the setup process, the CLI will prompt you for a few configuration options. Select the following:

- **Which linter to use?** → **Default ([Vue 2] babel, eslint)**
- **Install with npm and start now?** → **Yes**

Selecting **Yes** automatically installs the project dependencies and starts the development server.

After verifying that the application starts successfully, terminate the development server in the terminal and proceed to the next step.

Navigate to the project directory:

```bash
cd quickstart
```

## Adding Vue AI AssistView packages

To install the AI AssistView package, use the following command:

```bash
npm install @syncfusion/ej2-vue-interactive-chat --save
```

or

```bash
yarn add @syncfusion/ej2-vue-interactive-chat
```

## Adding CSS reference

Themes for Syncfusion<sup style="font-size:70%">&reg;</sup> Vue components can be applied using CSS files provided through [npm theme packages](https://www.npmjs.com/package/@syncfusion/ej2-material3-theme). For available themes, refer to the [Themes](https://ej2.syncfusion.com/vue/documentation/appearance/theme) documentation.

Install the **Material 3** theme package using the following command:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npm install @syncfusion/ej2-material3-theme --save

{% endhighlight %}
{% endtabs %}

Then add the following CSS reference to the **src/App.vue** file:

{% tabs %}
{% highlight html tabtitle="Options API ~/src/App.vue" %}

<style>
    @import "../node_modules/@syncfusion/ej2-material3-theme/styles/ai-assistview/index.css";
</style>

{% endhighlight %}
{% endtabs %}

## Adding AI AssistView component

The AI AssistView code should be added in the **src/App.vue** file.

{% tabs %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/getting-started/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/getting-started" %}

## Run the application

```bash
npm run serve
```

or

```bash
yarn run serve
```

## Registering Your Syncfusion License

Generate a license key from the [Syncfusion License Dashboard](https://www.syncfusion.com/account/downloads) and register it before rendering your Vue 2 application:

```javascript
import { registerLicense } from '@syncfusion/ej2-base';

registerLicense('YOUR_LICENSE_KEY');
```

> **Note:** A valid Syncfusion license is required for production use. Without a valid license, a trial license warning message will be displayed.

## Configure suggestions and responses

Use the [promptSuggestions](../api/ai-assistview#promptsuggestions) property to display a list of predefined suggestion chips. To provide custom responses, handle the [promptRequest](../api/ai-assistview#promptrequest) event, which is triggered when a user query is sent.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/defaultprompts/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/defaultprompts/app.vue %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "page.domainurl/code-snippet/ai-assistview/defaultprompts" %}

## Configure AI Providers

The AI AssistView sends each prompt to an AI provider. Every provider ships in the `@syncfusion/ej2-vue-interactive-chat` package, so no extra package is needed. Create a provider instance and assign it to the [provider](../api/ai-assistview#provider) property of the `AIAssistViewComponent`.

Each server-side provider needs a server endpoint that holds the API key. The provider classes need no vendor SDK; the Amazon Bedrock route is the exception and imports the AWS SDK. Chrome AI runs on the device and needs no endpoint. Check `ChromeAIProvider.isSupported()` before you use it, because only supported browsers offer the built-in model.

### Add a server endpoint

The `url` of a provider is a route on your server. The provider posts the request body of the AI service to `url` plus the service path, for example `/messages` for Anthropic and `/chat/completions` for OpenAI-compatible services. The endpoint adds the API key, sends the body to the service and streams the answer back, so the key never reaches the browser. The following endpoints use Express, a Node.js server framework. They need Node.js 18 or later, which provides `fetch`, and no other SDK, except Amazon Bedrock, which needs the AWS SDK. Except for Amazon Bedrock, the route forwards the upstream stream unchanged. The Bedrock route converts the AWS event stream into server-sent events, which is the format the provider reads.

Choose the provider:

{% tabs %}
{% highlight js tabtitle="OpenAI" %}
const express = require('express');
const app = express();

// Route: /ai/openai/responses
app.post('/ai/openai/responses', express.text({ type: '*/*' }), async (req, res) => {
  const controller = new AbortController();
  res.on('close', () => controller.abort());

  const upstream = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
    },
    body: req.body,
    signal: controller.signal,
  });
  res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
  for await (const chunk of upstream.body) {
    res.write(chunk);
  }
  res.end();
});

app.listen(3000);
{% endhighlight %}
{% highlight js tabtitle="OpenAI-compatible" %}
const express = require('express');
const app = express();

// Route: /ai/groq/chat/completions
// Groq is shown. For Azure OpenAI, Fireworks, Mistral, DeepSeek, xAI or OpenRouter,
// change the service URL and the key.
app.post('/ai/groq/chat/completions', express.text({ type: '*/*' }), async (req, res) => {
  const controller = new AbortController();
  res.on('close', () => controller.abort());

  const upstream = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
    },
    body: req.body,
    signal: controller.signal,
  });
  res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
  for await (const chunk of upstream.body) {
    res.write(chunk);
  }
  res.end();
});

app.listen(3000);
{% endhighlight %}
{% highlight js tabtitle="Anthropic" %}
const express = require('express');
const app = express();

// Route: /ai/anthropic/messages
app.post('/ai/anthropic/messages', express.text({ type: '*/*' }), async (req, res) => {
  const controller = new AbortController();
  res.on('close', () => controller.abort());

  const upstream = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: req.body,
    signal: controller.signal,
  });
  res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
  for await (const chunk of upstream.body) {
    res.write(chunk);
  }
  res.end();
});

app.listen(3000);
{% endhighlight %}
{% highlight js tabtitle="Gemini" %}
const express = require('express');
const app = express();

// The provider posts to /ai/gemini/<model>:streamGenerateContent
app.post('/ai/gemini/:model', express.text({ type: '*/*' }), async (req, res) => {
  const model = req.params.model;
  if (!/^[\w.-]+:streamGenerateContent$/.test(model)) {
    return res.status(404).send('Unknown route');
  }

  const controller = new AbortController();
  res.on('close', () => controller.abort());

  const upstream = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}?alt=sse`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': process.env.GEMINI_API_KEY,
      },
      body: req.body,
      signal: controller.signal,
    },
  );
  res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
  for await (const chunk of upstream.body) {
    res.write(chunk);
  }
  res.end();
});

app.listen(3000);
{% endhighlight %}
{% highlight js tabtitle="Cohere" %}
const express = require('express');
const app = express();

// Route: /ai/cohere/chat
app.post('/ai/cohere/chat', express.text({ type: '*/*' }), async (req, res) => {
  const controller = new AbortController();
  res.on('close', () => controller.abort());

  const upstream = await fetch('https://api.cohere.com/v2/chat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.COHERE_API_KEY}`,
    },
    body: req.body,
    signal: controller.signal,
  });
  res.status(upstream.status).type(upstream.headers.get('content-type') || 'text/event-stream');
  for await (const chunk of upstream.body) {
    res.write(chunk);
  }
  res.end();
});

app.listen(3000);
{% endhighlight %}
{% highlight js tabtitle="Amazon Bedrock" %}
// npm install @aws-sdk/client-bedrock-runtime
const express = require('express');
const { BedrockRuntimeClient, ConverseStreamCommand } = require('@aws-sdk/client-bedrock-runtime');

const app = express();
const client = new BedrockRuntimeClient({ region: process.env.AWS_REGION });

// Route: /ai/bedrock/:modelId/converse-stream
app.post('/ai/bedrock/:modelId/converse-stream', express.json(), async (req, res) => {
  const controller = new AbortController();
  res.on('close', () => controller.abort());

  const response = await client.send(
    new ConverseStreamCommand({ ...req.body, modelId: req.params.modelId }),
    { abortSignal: controller.signal },
  );

  // The provider reads server-sent events: one event per Bedrock stream event.
  res.type('text/event-stream');
  for await (const event of response.stream) {
    const [name, payload] = Object.entries(event)[0];
    res.write(`event: ${name}\ndata: ${JSON.stringify(payload)}\n\n`);
  }
  res.end();
});

app.listen(3000);
{% endhighlight %}
{% endtabs %}

> **Note:** The request body and the tools come from the browser, so treat them as untrusted input. Authenticate the endpoint, and limit the size and rate of requests, before you deploy.

Pass the provider class and the `url` that match each route:

| Provider class | Express route | `url` to pass |
|---|---|---|
| `OpenAIProvider` | `/ai/openai/responses` | `/ai/openai/responses`, called directly |
| `OpenAICompatibleProvider` | `/ai/groq/chat/completions` | `/ai/groq`, with `/chat/completions` appended |
| `AnthropicProvider` | `/ai/anthropic/messages` | `/ai/anthropic`, with `/messages` appended |
| `GeminiProvider` | `/ai/gemini/:model` | `/ai/gemini`, with `/<model>:streamGenerateContent` appended |
| `CohereProvider` | `/ai/cohere/chat` | `/ai/cohere`, with `/chat` appended |
| `BedrockProvider` | `/ai/bedrock/:modelId/converse-stream` | `/ai/bedrock`, with `/<model>/converse-stream` appended |

### Define environment variables

Add the credentials of your provider to a **.env** file in the server project root. The server endpoints above read these names. Replace the placeholder values with your own keys, and do not commit the file to source control. Load the file before the server starts, for example with `node --env-file=.env server.js` on Node.js 20.6 or later.

{% tabs %}
{% highlight bash tabtitle="OpenAI" %}
OPENAI_API_KEY="your-openai-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Groq" %}
GROQ_API_KEY="your-groq-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Anthropic" %}
ANTHROPIC_API_KEY="your-anthropic-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Gemini" %}
GEMINI_API_KEY="your-gemini-api-key"
{% endhighlight %}
{% highlight bash tabtitle="Cohere" %}
COHERE_API_KEY="your-cohere-api-key"
{% endhighlight %}
{% highlight bash tabtitle="AWS" %}
AWS_ACCESS_KEY_ID="your-aws-access-key-id"
AWS_SECRET_ACCESS_KEY="your-aws-secret-access-key"
AWS_REGION="us-east-1"
{% endhighlight %}
{% highlight bash tabtitle="Chrome AI" %}
# No environment variables. Chrome AI runs in the browser and needs no API key.
{% endhighlight %}
{% endtabs %}

### Vue component examples

Create the provider with the `url` of its server endpoint, and assign it to the `provider` property of `ejs-aiassistview`. Each example below is the complete **src/App.vue** file for that provider.

{% tabs %}
{% highlight html tabtitle="OpenAI" %}
<template>
  <ejs-aiassistview id="aiAssistView" :provider="provider" height="450px"></ejs-aiassistview>
</template>

<script>
import { AIAssistViewComponent, OpenAIProvider } from '@syncfusion/ej2-vue-interactive-chat';

const provider = new OpenAIProvider({
  url: '/ai/openai/responses',
  defaultModel: 'gpt-5-mini'
});

export default {
  components: { 'ejs-aiassistview': AIAssistViewComponent },
  data() {
    return { provider: provider };
  }
};
</script>
{% endhighlight %}
{% highlight html tabtitle="Groq" %}
<template>
  <ejs-aiassistview id="aiAssistView" :provider="provider" height="450px"></ejs-aiassistview>
</template>

<script>
import { AIAssistViewComponent, OpenAICompatibleProvider } from '@syncfusion/ej2-vue-interactive-chat';

// Groq uses the OpenAI-compatible Chat Completions API. The provider appends /chat/completions to the url.
const provider = new OpenAICompatibleProvider({
  url: '/ai/groq',
  defaultModel: 'llama-3.3-70b-versatile'
});

export default {
  components: { 'ejs-aiassistview': AIAssistViewComponent },
  data() {
    return { provider: provider };
  }
};
</script>
{% endhighlight %}
{% highlight html tabtitle="Anthropic" %}
<template>
  <ejs-aiassistview id="aiAssistView" :provider="provider" height="450px"></ejs-aiassistview>
</template>

<script>
import { AIAssistViewComponent, AnthropicProvider } from '@syncfusion/ej2-vue-interactive-chat';

const provider = new AnthropicProvider({
  url: '/ai/anthropic',
  defaultModel: 'claude-sonnet-4-5'
});

export default {
  components: { 'ejs-aiassistview': AIAssistViewComponent },
  data() {
    return { provider: provider };
  }
};
</script>
{% endhighlight %}
{% highlight html tabtitle="Gemini" %}
<template>
  <ejs-aiassistview id="aiAssistView" :provider="provider" height="450px"></ejs-aiassistview>
</template>

<script>
import { AIAssistViewComponent, GeminiProvider } from '@syncfusion/ej2-vue-interactive-chat';

const provider = new GeminiProvider({
  url: '/ai/gemini',
  defaultModel: 'gemini-2.5-flash'
});

export default {
  components: { 'ejs-aiassistview': AIAssistViewComponent },
  data() {
    return { provider: provider };
  }
};
</script>
{% endhighlight %}
{% highlight html tabtitle="Cohere" %}
<template>
  <ejs-aiassistview id="aiAssistView" :provider="provider" height="450px"></ejs-aiassistview>
</template>

<script>
import { AIAssistViewComponent, CohereProvider } from '@syncfusion/ej2-vue-interactive-chat';

const provider = new CohereProvider({
  url: '/ai/cohere',
  defaultModel: 'command-a-03-2025'
});

export default {
  components: { 'ejs-aiassistview': AIAssistViewComponent },
  data() {
    return { provider: provider };
  }
};
</script>
{% endhighlight %}
{% highlight html tabtitle="Amazon Bedrock" %}
<template>
  <ejs-aiassistview id="aiAssistView" :provider="provider" height="450px"></ejs-aiassistview>
</template>

<script>
import { AIAssistViewComponent, BedrockProvider } from '@syncfusion/ej2-vue-interactive-chat';

const provider = new BedrockProvider({
  url: '/ai/bedrock',
  defaultModel: 'us.anthropic.claude-sonnet-4-5-20250929-v1:0'
});

export default {
  components: { 'ejs-aiassistview': AIAssistViewComponent },
  data() {
    return { provider: provider };
  }
};
</script>
{% endhighlight %}
{% highlight html tabtitle="Chrome AI" %}
<template>
  <p v-if="!supported">Chrome built-in AI is not available in this browser.</p>
  <ejs-aiassistview v-else id="aiAssistView" :provider="provider" height="450px"></ejs-aiassistview>
</template>

<script>
import { AIAssistViewComponent, ChromeAIProvider } from '@syncfusion/ej2-vue-interactive-chat';

// Chrome AI needs no server endpoint and no API key. Check support before you render the component.
const provider = new ChromeAIProvider();

export default {
  components: { 'ejs-aiassistview': AIAssistViewComponent },
  data() {
    return { provider: provider, supported: ChromeAIProvider.isSupported() };
  }
};
</script>
{% endhighlight %}
{% endtabs %}

## Troubleshooting

- **AI AssistView not rendering styles:** Ensure the theme CSS is imported in `src/App.vue` and that any default Vue CLI starter styles are not overriding the AI AssistView styles.
- **Trial license warning banner:** Register a license key via `registerLicense()` from `@syncfusion/ej2-base`.
