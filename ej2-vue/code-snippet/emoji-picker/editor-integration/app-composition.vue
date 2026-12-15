<template>
  <div id="container">
    <div class="editor-row">
        <textarea id="message" ref="message" placeholder="Type a message" @blur="onBlur"></textarea>
        <ejs-emojipicker @select="onSelect" @close="onClose" :focusOnClose="false"></ejs-emojipicker>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { EmojiPickerComponent as EjsEmojipicker } from "@syncfusion/ej2-vue-emoji-picker";

const message = ref(null);
let start = 0;
let end = 0;

// Stores the caret position before the focus moves to the popup.
const onBlur = () => {
    start = message.value.selectionStart;
    end = message.value.selectionEnd;
};

// Inserts the selected emoji at the stored caret position.
const onSelect = (args) => {
    message.value.setRangeText(args.item.value, start, end, 'end');
    start = end = message.value.selectionStart;
};

// Moves the focus back to the text area.
const onClose = () => {
    message.value.focus();
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/emoji-picker/index.css";

#container {
  margin: 50px auto;
}

#message {
    width: 320px;
    height: 100px;
    resize: none;
}

.editor-row {
    display: flex;
    gap: 8px;
    align-items: flex-start;
}
</style>
