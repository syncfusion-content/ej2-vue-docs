<template>
  <ejs-formbuilder :enableInlineEditing="true"></ejs-formbuilder>
</template>

<script>
import { FormBuilder, InlineEditing } from "@syncfusion/ej2-form-builder";
import {
  FormBuilderComponent,
  FormBuilderPlugin
} from "@syncfusion/ej2-vue-form-builder";

FormBuilder.Inject(InlineEditing);

export default {
  name: "App",
  provide: {
    FormBuilderPlugin: [FormBuilderPlugin]
  },
  components: {
    "ejs-formbuilder": FormBuilderComponent
  }
};
</script>
