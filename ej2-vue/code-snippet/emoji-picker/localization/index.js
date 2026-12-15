import Vue from 'vue';
import { EmojiPickerPlugin } from "@syncfusion/ej2-vue-emoji-picker";
import { L10n } from '@syncfusion/ej2-base';
Vue.use(EmojiPickerPlugin);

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

new Vue({
	el: '#app',
	template: `
  <div id='container'>
    <ejs-emojipicker locale="de"></ejs-emojipicker>
  </div>
`
});
