<template>
  <div id="container">
    <ejs-emojipicker @created="onCreated" @before-open="onBeforeOpen" @open="onOpen" @before-close="onBeforeClose" @close="onClose" @select="onSelect" @search="onSearch" @destroyed="onDestroyed"></ejs-emojipicker>
  </div>
</template>

<script setup>
import { EmojiPickerComponent as EjsEmojipicker } from "@syncfusion/ej2-vue-emoji-picker";

const onCreated = () => {
    console.log('created');
};

const onBeforeOpen = (args) => {
    console.log('beforeOpen', args);
};

const onOpen = (args) => {
    console.log('open', args);
};

const onBeforeClose = (args) => {
    console.log('beforeClose', args);
};

const onClose = (args) => {
    console.log('close', args);
};

const onSelect = (args) => {
    console.log('select', args);
};

const onSearch = (args) => {
    console.log('search', args);
};

const onDestroyed = () => {
    console.log('destroyed');
};
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/emoji-picker/index.css";

#container {
  margin: 50px auto;
}
</style>
