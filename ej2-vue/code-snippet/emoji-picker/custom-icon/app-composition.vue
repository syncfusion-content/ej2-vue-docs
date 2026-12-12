<template>
  <div id="container">
    <ejs-emojipicker iconCss="e-custom-icon"></ejs-emojipicker>
  </div>
</template>

<script setup>
import { EmojiPickerComponent as EjsEmojipicker } from "@syncfusion/ej2-vue-emoji-picker";
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/emoji-picker/index.css";

#container {
  margin: 50px auto;
}

.e-custom-icon::before {
    content: '\1F60A';
    font-size: 18px;
}
</style>
