<template>
  <div id="container">
    <div class="method-buttons">
        <button class="e-btn" @click="showPopup">Show</button>
        <button class="e-btn" @click="hidePopup">Hide</button>
        <button class="e-btn" @click="togglePopup">Toggle</button>
    </div>
    <ejs-emojipicker ref="emojiPicker"></ejs-emojipicker>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { EmojiPickerComponent as EjsEmojipicker } from "@syncfusion/ej2-vue-emoji-picker";

const emojiPicker = ref(null);

const showPopup = () => {
    emojiPicker.value.ej2Instances.show();
};

const hidePopup = () => {
    emojiPicker.value.ej2Instances.hide();
};

const togglePopup = () => {
    emojiPicker.value.ej2Instances.toggle();
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/emoji-picker/index.css";

#container {
  margin: 50px auto;
}

.method-buttons {
    display: flex;
    gap: 8px;
    margin-bottom: 12px;
}
</style>
