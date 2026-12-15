---
layout: post
title: Components in Vue In-place Editor | Syncfusion
description: Learn how the Vue In-place Editor renders built-in and injectable components like TextBox, DatePicker, AutoComplete, and ComboBox via the type property.
control: Components 
platform: ej2-vue
documentation: ug
domainurl: ##DomainURL##
---

# Components in Vue In-place Editor

In-place Editor renders various components based on the [type](https://ej2.syncfusion.com/vue/documentation/api/inplace-editor#type) property and it have built-in and injectable component. To use injectable components, inject the required modules into `In-place Editor`. By default, the `type` property set to `Text` and render the `TextBox`.

The following table explains Injectable components module name and built-in components and their types.

| **Injectable Components** | **Built in Components** |
|-----------------------|---------------------|
| [AutoComplete](../auto-complete)  (`AutoComplete`)        | [TextBox](../textbox)  (`Text`)             |
| [ComboBox](../combo-box)  (`ComboBox`)              | [DropDownList](../drop-down-list)  (`DropDownList`)      |
| [DatePicker](../datepicker)  (`Date`)        | [MaskedTextBox](../maskedtextbox)   (`Mask`)      |
| [DateTimePicker](../datetimepicker)   (`DateTime`)     | [NumericTextBox](../numerictextbox)   (`Numeric`)    |
| [MultiSelect](../multi-select)   (`MultiSelect`)        |                     |
| [TimePicker](../timepicker)   (`Time`)         |                     |
| [DateRangePicker](../daterangepicker)   (`DateRange`)       |                     |
| [Slider](../range-slider)   (`Slider`)             |                     |
| [Rte](../rich-text-editor)     (`RTE`)              |                     |
| [ColorPicker](../color-picker)    (`Color`)       |                     |

In the following sample, built-in and injectable based In-place Editor components are rendered.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/in-place-editor/getting-started-cs2/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/in-place-editor/getting-started-cs2/app.vue %}
{% endhighlight %}
{% endtabs %}
        
{% previewsample "page.domainurl/code-snippet/in-place-editor/getting-started-cs2" %}

## Model configuration

Components properties and events can be customized using the In-place Editor [model](https://ej2.syncfusion.com/vue/documentation/api/inplace-editor#model) property.

In the following code, the `DatePicker` module is injected, the [type](https://ej2.syncfusion.com/vue/documentation/api/inplace-editor#type) defined as the `Date` and `DatePicker` properties are configured through [model](https://ej2.syncfusion.com/vue/documentation/api/inplace-editor#type) property to customize the [DatePicker](https://ej2.syncfusion.com/vue/documentation/api/datepicker) component at In-place Editor.

```ts
    model: {
        showTodayButton: true,
        placeholder: 'Select Date'
    }
```


{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}

<template>
  <div id="app">
    <ejs-inplaceeditor id="inplace_editor" type="Date" :value="datepickerValue" :model="model">
    </ejs-inplaceeditor>
  </div>
</template>

<script setup>

import { provide } from 'vue';
import { InPlaceEditorComponent as EjsInplaceeditor, DatePicker } from '@syncfusion/ej2-vue-inplace-editor';

provide("inplaceeditor", [DatePicker]);

const datepickerValue = new Date('04/12/2018');
const dateModel = {
  showTodayButton: true,
  placeholder: 'Select Date'
}
</script>

{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}

<template>
  <div id="app">
    <ejs-inplaceeditor id="inplace_editor" type="Date" :value="datepickerValue" :model="model">
    </ejs-inplaceeditor>
  </div>
</template>

<script>

import { InPlaceEditorComponent, DatePicker } from '@syncfusion/ej2-vue-inplace-editor';

export default {
  name: 'app',
  components: {
    'ejs-inplaceeditor': InPlaceEditorComponent
  },
  provide: {
    inplaceeditor: [DatePicker]
  },
  data() {
    return {
      datepickerValue: new Date('04/12/2018');
      dateModel: {
        showTodayButton: true,
        placeholder: 'Select Date'
      },
    }
  }
}
</script>

{% endhighlight %}
{% endtabs %}

## See Also

* [HTML5 components](./integration)