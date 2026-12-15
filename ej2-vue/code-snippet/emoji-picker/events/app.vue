<template>
  <div id="container">
    <ejs-emojipicker @created="onCreated" @before-open="onBeforeOpen" @open="onOpen" @before-close="onBeforeClose" @close="onClose" @select="onSelect" @search="onSearch" @destroyed="onDestroyed"></ejs-emojipicker>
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
    onCreated: function () {
        console.log('created');
    },
    onBeforeOpen: function (args) {
        console.log('beforeOpen', args);
    },
    onOpen: function (args) {
        console.log('open', args);
    },
    onBeforeClose: function (args) {
        console.log('beforeClose', args);
    },
    onClose: function (args) {
        console.log('close', args);
    },
    onSelect: function (args) {
        console.log('select', args);
    },
    onSearch: function (args) {
        console.log('search', args);
    },
    onDestroyed: function () {
        console.log('destroyed');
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
