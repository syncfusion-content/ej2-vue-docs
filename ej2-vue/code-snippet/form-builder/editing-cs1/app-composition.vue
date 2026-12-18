<template>
  <ejs-formbuilder :enableInlineEditing="true"></ejs-formbuilder>
</template>

<script setup>
import { provide } from "vue";
import { FormBuilder, InlineEditing } from "@syncfusion/ej2-form-builder";
import {
  FormBuilderComponent as EjsFormbuilder,
  FormBuilderPlugin
} from "@syncfusion/ej2-vue-form-builder";

FormBuilder.Inject(InlineEditing);
provide("FormBuilderPlugin", [FormBuilderPlugin]);
</script>
