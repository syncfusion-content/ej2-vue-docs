<template>
  <ejs-formbuilder :enableFileUploadImport="true"></ejs-formbuilder>
</template>

<script setup>
import { provide } from "vue";
import {
  FormBuilderComponent as EjsFormbuilder,
  FormBuilderPlugin
} from "@syncfusion/ej2-vue-form-builder";

provide("FormBuilderPlugin", [FormBuilderPlugin]);
</script>
