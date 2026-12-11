---
layout: post
title: Getting Started with Syncfusion A2UI for Vue | Syncfusion
description: Step-by-step guide to install the @syncfusion/ej2-vue-a2ui package and render your first A2UI v0.9 surface as a Syncfusion EJ2 Vue component.
control: Getting Started
platform: ej2-vue
documentation: ug
domainurl: ##DomainURL##
---

# Getting Started with Syncfusion Vue A2UI

This section walks through creating a simple Vue 3 app that renders a Syncfusion EJ2 Vue component from a list of [A2UI v0.9](https://a2ui.org/specification/v0.9-a2ui/) messages using the [Syncfusion A2UI for Vue package](https://www.npmjs.com/package/@syncfusion/ej2-vue-a2ui). The example below uses a **DataGrid** for illustration, but the same pattern — define an A2UI v0.9 message list, feed it to a `MessageProcessor` configured with `createSyncfusionCatalog()`, and render the result with `<SyncfusionA2UIProvider>` — works for every component in the catalog (**Chart**, **Scheduler**, **Calendar**, **RichTextEditor**, **Diagram**, **Spreadsheet** and more).

## Prerequisites

The following tools and runtime are required to build and run a Syncfusion A2UI Vue application.

| Tool | Version |
|------|---------|
| Vue | 3.5 or higher |
| Node.js | 22 or higher, Recommended: Latest Version|

## Set up a development environment

Generate a Vue 3 project with Vite and TypeScript in one command:

```bash
npx create-vite@latest my-app --template vue-ts
```

Then install the dependencies and start the development server:

```bash
cd my-app
npm install
npm run dev
```

Open the URL printed in the terminal (typically `http://localhost:5173/`) to verify the project starts, then stop the server and continue.

## Install the Syncfusion A2UI Vue packages

Install `@syncfusion/ej2-vue-a2ui` npm package:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npm install @syncfusion/ej2-vue-a2ui

{% endhighlight %}
{% endtabs %}

### Install a Syncfusion theme package

Themes for Syncfusion Vue components can be applied using CSS or SASS files from the npm theme packages, CDN, CRG, or Theme Studio.

This guide uses the **Tailwind 3** theme as an example. In this package, each component includes an `index.css` file that automatically loads all the required dependency styles. To install the Tailwind 3 theme package, use the following command:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npm install @syncfusion/ej2-tailwind3-theme

{% endhighlight %}
{% endtabs %}

N> Replace `@syncfusion/ej2-tailwind3-theme` with the theme package that matches your design system.

### Import the component styles

Import the required styles for each component family the agent will render in `src/style.css`. The example below imports the stylesheet for the **DataGrid** used in the getting-started code sample; add an `@import` line for every additional component family the agent may use (buttons, inputs, schedule, chart, etc.):

{% tabs %}
{% highlight css tabtitle="src/style.css" %}

@import "@syncfusion/ej2-tailwind3-theme/styles/grid/index.css";

{% endhighlight %}
{% endtabs %}

## Render your first Syncfusion A2UI surface

Replace the contents of `src/App.vue` with the snippet below. It wires up `MessageProcessor` with `syncfusionCatalog`, subscribes to `onSurfaceCreated`, and processes three A2UI v0.9 messages that render a DataGrid with two employee rows. `SyncfusionA2UIProvider` resolves each component to its Syncfusion adapter by default, so no custom resolver is needed.

{% tabs %}
{% highlight html tabtitle="src/App.vue" %}
<script setup lang="ts">
import { onUnmounted, shallowRef } from 'vue';
import { syncfusionCatalog, SyncfusionA2UIProvider } from '@syncfusion/ej2-vue-a2ui';
import { MessageProcessor } from '@a2ui/web_core/v0_9';
import type { ComponentApi, SurfaceModel } from '@a2ui/web_core/v0_9';

const GRID_MESSAGES = [
  {
    version: 'v0.9' as const,
    createSurface: { surfaceId: 'surface-1', catalogId: 'syncfusion-a2ui-catalog' },
  },
  {
    version: 'v0.9' as const,
    updateComponents: {
      surfaceId: 'surface-1',
      components: [
        { id: 'root', component: 'Column', children: ['grid1'] },
        {
          id: 'grid1',
          component: 'SyncfusionDataGrid',
          width: '100%',
          height: '320px',
          dataSource: { path: '/rows' },
          allowPaging: true,
          pageSettings: { pageSize: 5 },
          allowSorting: true,
          columns: [
            { field: 'id', headerText: 'Employee ID', width: 140 },
            { field: 'name', headerText: 'Name', width: 180 },
            { field: 'department', headerText: 'Department', width: 160 },
          ],
        },
      ],
    },
  },
  {
    version: 'v0.9' as const,
    updateDataModel: {
      surfaceId: 'surface-1',
      path: '/rows',
      value: [
        { id: 'EMP001', name: 'Emma Johnson', department: 'Engineering' },
        { id: 'EMP002', name: 'James Wilson', department: 'Sales' },
      ],
    },
  },
];

const surface = shallowRef<SurfaceModel<ComponentApi> | null>(null);
const processor = new MessageProcessor<ComponentApi>([syncfusionCatalog]);

const sub = processor.onSurfaceCreated((s) => {
  surface.value = s;
});

onUnmounted(() => {
  sub.unsubscribe();
});

const renderGrid = () => processor.processMessages(GRID_MESSAGES);
</script>

<template>
  <div>
    <button v-if="!surface" @click="renderGrid">Render Employee Grid</button>
    <SyncfusionA2UIProvider v-if="surface" :surface="surface" />
  </div>
</template>
{% endhighlight %}
{% endtabs %}

Run `npm run dev` and open the URL printed in the terminal to see the rendered Syncfusion DataGrid.

![A2UI employee DataGrid rendered in the Vue application](../appearance/images/a2ui-getting-started.png)

## See also

- [Overview](./overview)
- [AI Integration](./ai-integration)
- [Supported Components](./supported-components)
