---
layout: post
title: Item template in Vue Emoji Picker | Syncfusion
description: Learn how to customize the rendering of the items in the Syncfusion Vue Emoji Picker palette with the itemTemplate property.
platform: ej2-vue
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Item template in Vue Emoji Picker

The [`itemTemplate`](https://ej2.syncfusion.com/vue/documentation/api/emoji-picker/#itemtemplate) property customizes how each item is rendered in the palette. By default, the `value` of the item is shown.

The template can be a template string, the CSS selector of a template element, or a function. The item is passed to the template, so you can use its `value`, `name`, `keywords`, and `groupBy` fields.

The following example shows each item in a custom element that grows when it is hovered.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/emoji-picker/item-template/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/emoji-picker/item-template/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/item-template/index" %}

> The template only changes the content of the item. The keyboard navigation, the selection, and the accessible name of the item work in the same way as for the default items.
