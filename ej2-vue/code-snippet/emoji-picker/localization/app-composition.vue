<template>
  <div id="container">
    <ejs-emojipicker locale="de"></ejs-emojipicker>
  </div>
</template>

<script setup>
import { EmojiPickerComponent as EjsEmojipicker } from "@syncfusion/ej2-vue-emoji-picker";
import { L10n } from '@syncfusion/ej2-base';

// Loads the German texts of the Emoji Picker.
L10n.load({
    'de': {
        'emojipicker': {
            emojiPicker: 'Emoji-Auswahl',
            searchEmoji: 'Emoji suchen',
            noResultsFound: 'Keine Ergebnisse gefunden',
            recentlyUsed: 'Zuletzt verwendet',
            searchResults: 'Suchergebnisse',
            resultsFound: '{0} Ergebnisse gefunden',
            emojiCategories: 'Emoji-Kategorien',
            escToClose: 'Esc zum Schließen',
            other: 'Andere'
        }
    }
});
</script>

<style>
@import "../node_modules/@syncfusion/ej2-tailwind3-theme/styles/emoji-picker/index.css";

#container {
  margin: 50px auto;
}
</style>
