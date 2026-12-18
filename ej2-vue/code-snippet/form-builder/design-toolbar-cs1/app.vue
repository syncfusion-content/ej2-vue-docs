<template>
  <ejs-formbuilder :designToolbarSettings="designToolbarSettings"></ejs-formbuilder>
</template>

<script>
import {
  FormBuilderComponent,
  FormBuilderPlugin
} from "@syncfusion/ej2-vue-form-builder";

export default {
  name: "App",
  provide: {
    FormBuilderPlugin: [FormBuilderPlugin]
  },
  components: {
    "ejs-formbuilder": FormBuilderComponent
  },
  data() {
    return {
      designToolbarSettings: {
        orientation: "Vertical",
        position: "TopRight"
      }
    };
  }
};
</script>
