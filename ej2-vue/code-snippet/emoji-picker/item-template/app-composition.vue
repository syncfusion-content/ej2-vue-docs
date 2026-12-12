<template>
  <div id="container">
    <ejs-emojipicker :itemTemplate="itemTemplate"></ejs-emojipicker>
  </div>
</template>

<script setup>
import { EmojiPickerComponent as EjsEmojipicker } from "@syncfusion/ej2-vue-emoji-picker";

// Renders each item with a custom element.
const itemTemplate = '<span class="e-custom-emoji" title="${name}">${value}</span>';
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/emoji-picker/index.css";

#container {
  margin: 50px auto;
}

.e-custom-emoji {
    display: inline-block;
    transition: transform 0.15s ease-in-out;
}

.e-emoji-picker-item:hover .e-custom-emoji {
    transform: scale(1.3);
}
</style>
