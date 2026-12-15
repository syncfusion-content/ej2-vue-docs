---
layout: post
title: Virtualization in Vue ListBox | Syncfusion
description: Render large Syncfusion Vue ListBox datasets efficiently with enableVirtualization, loading items while scrolling.
platform: ej2-vue
control: Virtualization
documentation: ug
domainurl: ##DomainURL##
---

# Virtualization in Vue ListBox

Virtualization improves the performance of the Vue ListBox when working with large datasets. Instead of rendering all items at once, the ListBox renders only the items that are visible within the specified height and dynamically loads additional items as scrolling occurs. This approach reduces the number of DOM elements and helps maintain smooth scrolling and better responsiveness.

During initial rendering, the ListBox loads only the items required to fill the visible area. As the user scrolls, additional items are loaded on demand, while the existing list elements are reused to display new content. By recycling DOM elements internally, virtualization minimizes memory usage and improves rendering efficiency, even when the data source contains thousands of records.

Virtualization requires three settings:

1. Module injection: provide the `VirtualScroll` module to the ListBox with the `listbox` key of the `provide` option (Options API) or the `provide()` function (Composition API).
2. The [`enableVirtualization`](https://ej2.syncfusion.com/vue/documentation/api/list-box#enablevirtualization) property, set to `true`.
3. The [`height`](https://ej2.syncfusion.com/vue/documentation/api/list-box#height) property. The height determines how many items are visible, and therefore how many items the ListBox renders at one time.

The following example demonstrates the Vue ListBox with virtualization enabled.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/list-box/virtual-scroll/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/list-box/virtual-scroll/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/list-box/virtual-scroll" %}
