---
layout: post
title: Vue 3 getting started with the Emoji Picker component | Syncfusion
description: Learn how to get started with the Syncfusion Vue Emoji Picker control in Vue 3. Explore setup, the Options and Composition APIs, and how to render the Emoji Picker button.
control: Emoji Picker
platform: ej2-vue
documentation: ug
domainurl: ##DomainURL##
---

# Getting Started with Syncfusion Emoji Picker component in Vue 3

This article provides a step-by-step guide for setting up a [Vite](https://vitejs.dev) project with a JavaScript environment and integrating the Syncfusion<sup style="font-size:70%">&reg;</sup> Vue Emoji Picker component. The example uses the [Options API](https://vuejs.org/guide/introduction.html#options-api) and the [Composition API](https://vuejs.org/guide/introduction.html#composition-api).

The `Composition API` is a feature of Vue 3 that organizes component logic with functions. The `Options API` organizes the same logic with options such as `components`.

## Prerequisites

[System requirements for Syncfusion<sup style="font-size:70%">&reg;</sup> Vue UI components](https://ej2.syncfusion.com/vue/documentation/system-requirements)

## Setup for local development

Set up a Vue 3 application using [Vite](https://vitejs.dev). For detailed steps, refer to the Vite [installation instructions](https://vitejs.dev/guide).

To create a new Vue 3 application, run one of the following commands based on your preferred language:

***Vue with JavaScript***

```bash
npm create vite@latest my-app -- --template vue
```

***Vue with TypeScript***

```bash
npm create vite@latest my-app -- --template vue-ts
```

During the setup process, the CLI prompts you for a few configuration options. Select the following:

- **Which linter to use?** → **Default ([Vue 3] babel, eslint)**
- **Install with npm and start now?** → **No**

Select **No** because the Syncfusion packages are installed in the next steps. Then, navigate to the project directory:

```bash
cd my-app
```

## Add Vue Emoji Picker packages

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

This guide uses the Tailwind 3 theme. Install the theme package using the following command:

{% tabs %}
{% highlight bash tabtitle="npm" %}

npm install @syncfusion/ej2-tailwind3-theme --save

{% endhighlight %}
{% endtabs %}

Then add the following CSS reference to the **src/App.vue** file:

{% tabs %}
{% highlight html tabtitle="Composition API ~/src/App.vue" %}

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
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
  <div id="container">
    <ejs-emojipicker></ejs-emojipicker>
  </div>
</template>

<script setup>
import { EmojiPickerComponent as EjsEmojipicker } from "@syncfusion/ej2-vue-emoji-picker";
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

## Run the project

To run the project, use the following command:

```bash
npm run dev
```

or

```bash
yarn run dev
```

The output appears as follows:

{% previewsample "page.domainurl/code-snippet/emoji-picker/getting-started-cs1/index" %}

> Refer to the [Vue Emoji Picker](https://www.syncfusion.com/vue-ui-components) product page for more information. You can also explore the [Vue Emoji Picker samples](https://ej2.syncfusion.com/vue/demos/#/tailwind3/emoji-picker/overview.html) that show how to render the Emoji Picker in Vue.
