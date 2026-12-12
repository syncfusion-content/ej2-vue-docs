<template>
  <div id="container">
    <ejs-emojipicker cssClass="e-custom-picker"></ejs-emojipicker>
  </div>
</template>

<script>
import { EmojiPickerComponent } from "@syncfusion/ej2-vue-emoji-picker";

export default {
  name: "App",
  components: {
    "ejs-emojipicker": EmojiPickerComponent
  }
}
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/emoji-picker/index.css";

#container {
  margin: 50px auto;
}

.e-emoji-picker.e-custom-picker,
.e-emoji-picker-popup.e-custom-picker .e-emoji-picker-header {
    background-color: #e0f2fe;
}

.e-emoji-picker-popup.e-custom-picker .e-emoji-picker-item:hover {
    background-color: #bae6fd;
}
</style>
