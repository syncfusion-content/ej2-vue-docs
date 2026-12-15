<template>
  <div id="container">
    <ejs-emojipicker :items="items" :enableSearch="false" :showRecent="false"></ejs-emojipicker>
  </div>
</template>

<script setup>
import { EmojiPickerComponent as EjsEmojipicker } from "@syncfusion/ej2-vue-emoji-picker";

// Items without a groupBy value are shown in one flat grid.
const items = [
    { value: '👍', name: 'thumbs up', keywords: ['like', 'yes'] },
    { value: '❤️', name: 'red heart', keywords: ['love'] },
    { value: '😂', name: 'face with tears of joy', keywords: ['laugh'] },
    { value: '😮', name: 'face with open mouth', keywords: ['wow', 'surprise'] },
    { value: '😢', name: 'crying face', keywords: ['sad'] },
    { value: '🎉', name: 'party popper', keywords: ['celebrate', 'tada'] }
];
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/emoji-picker/index.css";

#container {
  margin: 50px auto;
}
</style>
