---
layout: post
title: Methods in Vue Emoji Picker | Syncfusion
description: Learn about the methods of the Syncfusion Vue Emoji Picker to open, close, and focus it, and to add recently used emojis.
platform: ej2-vue
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Methods in Vue Emoji Picker

The following methods are available in the Emoji Picker.

| Method | Description |
|---|---|
| [`show`](https://ej2.syncfusion.com/vue/documentation/api/emoji-picker/#show) | Opens the popup. |
| [`hide`](https://ej2.syncfusion.com/vue/documentation/api/emoji-picker/#hide) | Closes the popup. |
| [`toggle`](https://ej2.syncfusion.com/vue/documentation/api/emoji-picker/#toggle) | Opens the popup when it is closed, and closes it when it is open. |
| [`isOpen`](https://ej2.syncfusion.com/vue/documentation/api/emoji-picker/#isopen) | Returns `true` when the popup is open. |
| [`focusIn`](https://ej2.syncfusion.com/vue/documentation/api/emoji-picker/#focusin) | Sets the focus to the Emoji Picker. |
| [`recordRecent`](https://ej2.syncfusion.com/vue/documentation/api/emoji-picker/#recordrecent) | Adds an item to the recently used emojis. |
| [`destroy`](https://ej2.syncfusion.com/vue/documentation/api/emoji-picker/#destroy) | Removes the Emoji Picker and its popup from the page. |

The following example opens and closes the popup with the `show`, `hide`, and `toggle` methods.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/emoji-picker/methods/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/emoji-picker/methods/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/methods/index" %}
