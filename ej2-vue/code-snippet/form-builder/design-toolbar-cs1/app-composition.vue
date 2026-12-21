<template>
  <ejs-formbuilder :designToolbarSettings="designToolbarSettings"></ejs-formbuilder>
</template>

<script setup>
import { provide, ref } from "vue";
import {
  FormBuilderComponent as EjsFormbuilder,
  FormBuilderPlugin
} from "@syncfusion/ej2-vue-form-builder";

provide("FormBuilderPlugin", [FormBuilderPlugin]);

const designToolbarSettings = ref({
  orientation: "Vertical",
  position: "TopRight"
});
</script>
