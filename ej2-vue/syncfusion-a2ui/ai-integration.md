---
layout: post
title: AI Integration with Syncfusion Vue A2UI | Syncfusion
description: Connect a Vue 3 app using @syncfusion/ej2-vue-a2ui to a remote A2UI v0.9 agent and render EJ2 components.
control: AI Integration
platform: ej2-vue
documentation: ug
domainurl: ##DomainURL##
---

# AI Integration with Syncfusion Vue A2UI

This page shows how to wire a Syncfusion A2UI Vue 3 host to a remote [A2UI v0.9](https://a2ui.org/specification/v0.9-a2ui/) agent that speaks [JSON-RPC 2.0](https://www.jsonrpc.org/specification) over HTTP. The [Getting Started](./getting-started) page showed how to render a Syncfusion surface from a static A2UI v0.9 message list. This page covers connecting your Vue app to a remote, A2UI-compatible agent so the agent's responses drive the surface in real time and user interactions inside the surface flow back to the agent.

N> Syncfusion A2UI for Vue is currently in **preview (beta)** and is published on npm. The A2UI v0.9 wire format is stable, but the package API, catalog ID, and Zod schemas may evolve before the first stable release. See the [Overview](./overview) for the full preview terms.

## Prerequisites

The following tools and runtime are required to build and run an A2UI-integrated Syncfusion Vue application.

| Tool | Version |
|------|---------|
| Vue | 3.5 or higher |
| Node.js | 22 or higher, Recommended: Latest Version|

You also need:

- An existing Vue 3 app that already uses [Syncfusion A2UI for Vue package](https://www.npmjs.com/package/@syncfusion/ej2-vue-a2ui) and renders a static surface as described in the [Getting Started](./getting-started) page.
- A running A2UI v0.9-compatible agent exposed over HTTP that accepts [JSON-RPC 2.0](https://www.jsonrpc.org/specification) `message/send` requests (for example, `http://localhost:10004`).
- A registered Syncfusion license key. See [License key generation](../licensing/license-key-generation) and [License key registration](../licensing/license-key-registration).

## What "AI integration" means here

The [Syncfusion A2UI for Vue package](https://www.npmjs.com/package/@syncfusion/ej2-vue-a2ui) is the rendering half of an A2UI flow. The agent half (the LLM, the tool-calling loop, the JSON-RPC server) is a separate concern. To wire the two together, your host app needs to:

1. **Send the user's prompt** to the agent as a JSON-RPC `message/send` request whose `params.message.parts[0]` is `{ text: query }`.
2. **Receive the agent's response** as a JSON-RPC envelope whose `result.artifacts[0].parts[0].data.a2uiEnvelope` is an array of A2UI v0.9 messages (`createSurface`, `updateComponents`, `updateDataModel`, …).
3. **Pass that array** to `processor.processMessages(messages)`. The processor validates each message, builds a `SurfaceModel`, and emits it on `onSurfaceCreated`.
4. **Forward component interactions** to the agent. The `MessageProcessor` takes an `actionHandler` as the second constructor argument; whenever the user clicks a button, sorts a grid, picks a date, or selects a row, the adapter calls your handler with the action payload. Forward that payload to the agent as a new `message/send` request whose `params.message.parts[0]` is `{ data: action }`, and the cycle repeats.

## How it works

![A2UI message processing workflow](../appearance/images/a2ui-flowchart.png)

*Figure: End-to-end A2UI message processing workflow.*

The diagram from the [Overview](./overview) applies here too, with one extra back arrow: every component action flows back to the agent as a `message/send` request whose `params.message.parts[0]` is `{ data: action }`. The agent decides what to do next, update the same surface (`updateComponents` / `updateDataModel`) or replace it (`createSurface` on a different `surfaceId`), and returns a new `a2uiEnvelope`. The cycle repeats for as long as the surface is active.

## Connect to a remote A2UI agent

Update `src/App.vue` to wire the chat input, `MessageProcessor`, and `SyncfusionA2UIProvider` together.

{% tabs %}
{% highlight html tabtitle="src/App.vue" %}
<script setup lang="ts">
import { onBeforeUnmount, ref, shallowRef } from 'vue';
import { MessageProcessor } from '@a2ui/web_core/v0_9';
import type { ComponentApi, SurfaceModel } from '@a2ui/web_core/v0_9';
import { SyncfusionA2UIProvider, createSyncfusionCatalog } from '@syncfusion/ej2-vue-a2ui';

const AGENT_URL = import.meta.env.VITE_AGENT_URL || 'http://localhost:10004';

// Calls the agent with one message part (text or an action) and returns the
// A2UI envelope from the response, or undefined when the response has none.
async function callAgent(part: Record<string, unknown>): Promise<any[] | undefined> {
  const res = await fetch(AGENT_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: `req-${Date.now()}`,
      method: 'message/send',
      params: {
        message: {
          kind: 'message',
          messageId: `msg-${Date.now()}`,
          role: 'user',
          parts: [part],
        },
      },
    }),
  });
  const envelope = await res.json();
  return envelope?.result?.artifacts?.[0]?.parts?.[0]?.data?.a2uiEnvelope;
}

const query = ref('');
const sending = ref(false);
const errorText = ref<string | null>(null);

const catalog = createSyncfusionCatalog();

// Component interactions inside the surface are forwarded to the agent.
const processor = new MessageProcessor<ComponentApi>([catalog], async (action) => {
  const messages = await callAgent({ data: action });
  if (messages) {
    resetSurfacesFor(messages);
    processor.processMessages(messages as never);
  }
});
const surface = shallowRef<SurfaceModel<ComponentApi> | null>(null);

// onSurfaceCreated fires before the surface has components, so the surface is
// shown after processMessages() has populated it.
const sub = processor.onSurfaceCreated((created) => {
  surface.value = created;
});

// Agents may reuse a surface ID across queries; the core rejects a duplicate
// createSurface, so delete any surface the new envelope creates first.
function resetSurfacesFor(messages: any[]) {
  for (const msg of messages) {
    const surfaceId = msg?.createSurface?.surfaceId;
    if (surfaceId && processor.model.getSurface(surfaceId)) {
      processor.processMessages([{ version: msg.version, deleteSurface: { surfaceId } }] as never);
    }
  }
}

async function sendQuery() {
  const text = query.value.trim();
  if (!text || sending.value) return;
  sending.value = true;
  errorText.value = null;
  surface.value = null;
  try {
    const messages = await callAgent({ text });
    if (!messages) {
      errorText.value = 'The agent returned no A2UI envelope.';
      return;
    }
    resetSurfacesFor(messages);
    processor.processMessages(messages as never);
  } catch (e) {
    errorText.value = `Request failed: ${(e as Error).message}`;
  } finally {
    sending.value = false;
  }
}

onBeforeUnmount(() => {
  sub.unsubscribe();
});
</script>

<template>
  <div class="ai-test" style="padding: 16px">
    <form class="ai-query" @submit.prevent="sendQuery">
      <input
        v-model="query"
        type="text"
        placeholder="Ask the agent something…"
        style="flex: 1; padding: 8px"
      />
      <button type="submit" :disabled="sending">{{ sending ? 'Sending…' : 'Send' }}</button>
    </form>
    <p v-if="errorText" class="ai-error">{{ errorText }}</p>
    <SyncfusionA2UIProvider :surface="surface" />
  </div>
</template>

<style scoped>
.ai-query {
  display: flex;
  gap: 8px;
  margin-bottom: 16px;
}

.ai-error {
  color: #b91c1c;
}
</style>
{% endhighlight %}
{% endtabs %}

### Import the component styles

The `src/App.vue` example imports the full Tailwind 3 theme, `@syncfusion/ej2-tailwind3-theme/styles/tailwind3.css`. An agent can render any component in the catalog at runtime, so the full theme avoids unstyled widgets. To keep the bundle smaller, import only the stylesheets for the components your agent uses, for example `@syncfusion/ej2-tailwind3-theme/styles/grid/index.css`.

To use another theme, replace `tailwind3` with the matching package: `@syncfusion/ej2-material-theme`, `@syncfusion/ej2-fluent2-theme`, `@syncfusion/ej2-material3-theme` or `@syncfusion/ej2-bootstrap5-theme`.

## How the round-trip works

1. **Initial prompt.** The user types a query ("Show me last quarter's sales by region") and clicks **Send**. `sendQuery()` posts a JSON-RPC `message/send` request whose `params.message.parts[0]` is `{ text: query }` to `AGENT_URL`.
2. **Agent response.** The agent runs the LLM, decides which A2UI components to render, and returns a JSON-RPC envelope whose `result.artifacts[0].parts[0].data.a2uiEnvelope` is an array of A2UI v0.9 messages (typically `createSurface` → `updateComponents` → `updateDataModel`).
3. **Process the messages.** `processor.processMessages(messages)` validates each message against the bundled Zod schemas, builds a `SurfaceModel`, and fires `onSurfaceCreated`. `<SyncfusionA2UIProvider>` renders the surface.
4. **User interacts.** When the user clicks a button, sorts the grid, picks a date, or selects a row, the matching Syncfusion adapter calls the `actionHandler` passed to the `MessageProcessor` constructor with the action payload.
5. **Forward to agent.** The handler posts the action back to the agent as a new `message/send` request whose `params.message.parts[0]` is `{ data: action }`. The agent decides what to do next—update the same surface (`updateComponents` / `updateDataModel`) or replace it with a new one (`createSurface` on a different `surfaceId`)—and returns a new `a2uiEnvelope`. The cycle repeats.

## Run the agent

The example agent referenced above is the Contoso Dynamics demo that ships in the `syncfusion-a2ui-agent` repository. To run it locally:

```bash
# 1. Clone the agent repo
git clone https://github.com/syncfusion/syncfusion-a2ui-agent.git
cd syncfusion-a2ui-agent

# 2. Install the ADK and the example package
#    Use `python -m pip` instead of `pip` so the command works on every
#    platform (Windows, macOS, Linux), even if `pip` is not on PATH.
#    On Windows, use `py -m pip …` if `python` is not on PATH.
python -m pip install -e ".[dev]"
python -m pip install -e examples

# 3. Configure your AI provider credentials
cp examples/.env.example examples/.env
# Open examples/.env and fill in AZURE_API_KEY, AZURE_API_BASE, MODEL_NAME, etc.

# 4. Start the agent as an A2A server on http://localhost:10004
python examples/generic_demo_agent.py --serve
```

**Which example should I run?** Two ship with the repository:

| Example | Port | Use it for |
| --- | --- | --- |
| `python examples/generic_demo_agent.py --serve` | `10004` | Contoso Dynamics enterprise dashboards, grounded on `demo_examples.json` (employees, sales, inventory, calendar events). The default choice for the snippet above. |
| `python examples/flight_booking_agent.py --serve` | `10006` | SkyWave Airlines three-stage flight booking workflow (search → results → booking & confirmation). |

The snippet above targets port `10004` (Contoso). If you switch to the SkyWave example, set `VITE_AGENT_URL` to `http://localhost:10006` (or change the default in `App.vue`).

The agent boots an HTTP server that speaks [JSON-RPC 2.0](https://www.jsonrpc.org/specification) `message/send` over `/`. Leave the terminal running and start the Vue app in a second terminal.

## Run the application

Start the Vue development server and open the URL printed in the terminal. Enter a prompt, such as "Show me last quarter's sales by region in a grid", and select **Send**. The agent response is rendered as Syncfusion components.

![A2UI assistant rendering Syncfusion components from an agent response](../appearance/images/a2ui-ai-integration.png)

## Things to customize

- **Agent URL.** The example uses `http://localhost:10004` by default. Replace it with the URL of your own agent, or set `VITE_AGENT_URL` in your `.env` file.
- **Error handling.** `SyncfusionSurfaceErrorBoundary` catches rendering errors inside the surface and displays a fallback message instead of crashing the host app.

## See also

- [Overview](./overview)
- [Getting Started](./getting-started)
- [Supported Components](./supported-components)
- [A2UI v0.9 protocol](https://a2ui.org/specification/v0.9-a2ui/)
