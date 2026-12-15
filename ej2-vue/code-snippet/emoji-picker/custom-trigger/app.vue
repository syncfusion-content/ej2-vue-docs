<template>
  <div id="container">
    <button id="emoji-trigger" class="e-btn" @click="onTriggerClick">Add reaction</button>
    <ejs-emojipicker ref="emojiPicker" :showButton="false" relateTo="#emoji-trigger"></ejs-emojipicker>
  </div>
</template>

<script>
import { EmojiPickerComponent } from "@syncfusion/ej2-vue-emoji-picker";

export default {
  name: "App",
  components: {
    "ejs-emojipicker": EmojiPickerComponent
  },
  methods: {
    onTriggerClick: function () {
        // Opens or closes the popup from the custom trigger.
        this.$refs.emojiPicker.ej2Instances.toggle();
    }
  }
}
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/emoji-picker/index.css";

#container {
  margin: 50px auto;
}
</style>
