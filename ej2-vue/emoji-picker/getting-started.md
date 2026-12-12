---
layout: post
title: Getting started with the Vue Emoji Picker component | Syncfusion
description: Learn how to get started with the Syncfusion Vue Emoji Picker control. Explore setup, features, examples, and customization options.
control: Getting started 
platform: ej2-vue
documentation: ug
domainurl: ##DomainURL##
---

# Getting Started with the Vue Emoji Picker Component in Vue 2

This article provides a step-by-step guide for setting up a Vue 2 project using [Vue-CLI](https://cli.vuejs.org) and integrating the Syncfusion<sup style="font-size:70%">&reg;</sup> Vue Emoji Picker component.

## Prerequisites

[System requirements for Syncfusion<sup style="font-size:70%">&reg;</sup> Vue UI components](https://ej2.syncfusion.com/vue/documentation/system-requirements)

## Setup the Vue 2 project

Easily set up a Vue 2 application using Vue CLI, which provides a reliable development environment, a streamlined project structure, and optimized builds compared to older setup tools. For detailed steps, refer to the Vue CLI [installation instructions](https://cli.vuejs.org/guide/installation.html).

> **Note:** To create a Vue 2 application using Vue CLI, refer to this [documentation](https://ej2.syncfusion.com/vue/documentation/getting-started/vue-2-vue-cli) for more details.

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

## Adding Vue Emoji Picker packages

To install the Emoji Picker package, use the following command:

```bash
npm install @syncfusion/ej2-vue-emoji-picker --save
```
or

```bash
yarn add @syncfusion/ej2-vue-emoji-picker
```

## Adding CSS reference

Themes for Syncfusion<sup style="font-size:70%">&reg;</sup> components can be applied using CSS files provided through [npm theme packages](https://www.npmjs.com/package/@syncfusion/ej2-tailwind3-theme). For available themes, refer to the [Themes](https://ej2.syncfusion.com/vue/documentation/appearance/theme) documentation.

Install the **Tailwind 3** theme package using the following command:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npm install @syncfusion/ej2-tailwind3-theme --save

{% endhighlight %}
{% endtabs %}

Then add the following CSS reference to the **src/App.vue** file:

{% tabs %}
{% highlight html tabtitle="Options API ~/src/App.vue" %}

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/emoji-picker/index.css";
</style>

{% endhighlight %}
{% endtabs %}

## Adding Emoji Picker component

The Emoji Picker code should be added in the **src/App.vue** file. The component renders a button that opens the emoji palette.

{% tabs %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
  <div id="container">
    <ejs-emojipicker></ejs-emojipicker>
  </div>
</template>

<script>
import { EmojiPickerComponent } from "@syncfusion/ej2-vue-emoji-picker";

export default {
  name: "App",
  components: {
    "ejs-emojipicker": EmojiPickerComponent
  }
}
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/emoji-picker/index.css";

#container {
  margin: 50px auto;
}
</style>

{% endhighlight %}
{% endtabs %}

The Emoji Picker uses the built-in emoji set when the `items` property is not set. To use your own items, bind `items` to a list of objects with `value`, `name`, `keywords`, and `groupBy` properties.

## Run the application

```bash
npm run serve
```

or

```bash
yarn run serve
```

{% previewsample "page.domainurl/code-snippet/emoji-picker/getting-started-cs1" %}

## See Also

* [Getting Started with the Emoji Picker in Vue 3](./vue-3-getting-started)
* [Emoji Picker samples](https://ej2.syncfusion.com/vue/demos/#/tailwind3/emoji-picker/overview.html)