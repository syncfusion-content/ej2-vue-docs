---
layout: post
title: Globalization in Vue Emoji Picker | Syncfusion
description: Learn how to localize the texts of the Syncfusion Vue Emoji Picker and render it in a right-to-left layout.
platform: ej2-vue
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Globalization in Vue Emoji Picker

## Localization

The texts of the Emoji Picker can be translated to any culture. Load the translated texts for the `emojipicker` module with the `L10n.load` method, and bind the [`locale`](https://ej2.syncfusion.com/vue/documentation/api/emoji-picker/#locale) property to the culture.

The following table lists the texts of the Emoji Picker and their default values in English.

| Locale key | Default text |
|---|---|
| `emojiPicker` | Emoji Picker |
| `searchEmoji` | Search emoji |
| `noResultsFound` | No results found |
| `recentlyUsed` | Recently Used |
| `searchResults` | Search results |
| `resultsFound` | {0} results found |
| `emojiCategories` | Emoji categories |
| `escToClose` | Esc to close |
| `other` | Other |

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/emoji-picker/localization/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/emoji-picker/localization/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/localization/index" %}

> The names of the built-in categories and emojis are not localized. To show them in another language, provide your own items with translated `name`, `keywords`, and `groupBy` values.

## Right-to-left

To render the Emoji Picker from right to left, bind the [`enableRtl`](https://ej2.syncfusion.com/vue/documentation/api/emoji-picker/#enablertl) property to `true`. The <kbd>Left Arrow</kbd> and <kbd>Right Arrow</kbd> keys are also reversed in the palette.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/emoji-picker/rtl/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/emoji-picker/rtl/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/rtl/index" %}
