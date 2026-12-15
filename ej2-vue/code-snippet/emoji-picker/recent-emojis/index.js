import Vue from 'vue';
import { EmojiPickerPlugin } from "@syncfusion/ej2-vue-emoji-picker";
Vue.use(EmojiPickerPlugin);

new Vue({
	el: '#app',
	template: `
  <div id='container'>
    <ejs-emojipicker id="emoji-picker-recent" :showRecent="true" :enablePersistence="true"></ejs-emojipicker>
  </div>
`
});
