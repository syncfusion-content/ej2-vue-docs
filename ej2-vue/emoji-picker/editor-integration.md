---
layout: post
title: Editor integration in Vue Emoji Picker | Syncfusion
description: Learn how to connect the Syncfusion Vue Emoji Picker to a text area and insert the selected emoji at the caret position.
platform: ej2-vue
control: Emoji Picker
documentation: ug
domainurl: ##DomainURL##
---

# Editor integration in Vue Emoji Picker

The Emoji Picker does not insert the selected item by itself. Your application decides where the item goes, using the `select` event. This section shows how to insert the selected emoji at the caret position of a text area.

1. Store the caret position when the text area loses the focus, because the focus moves to the popup when it opens.
2. In the `select` event, insert `args.item.value` at the stored position with the `setRangeText` method of the text area.
3. Bind the `focusOnClose` property to `false`, and move the focus back to the text area in the `close` event, so the user can continue typing.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/emoji-picker/editor-integration/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/emoji-picker/editor-integration/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/emoji-picker/editor-integration/index" %}

> For a content editable element, store the selection `Range` instead of the caret position, and insert a text node with the emoji into the range.
