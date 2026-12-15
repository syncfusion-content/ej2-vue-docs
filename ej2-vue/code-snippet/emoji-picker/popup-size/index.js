import Vue from 'vue';
import { EmojiPickerPlugin } from "@syncfusion/ej2-vue-emoji-picker";
Vue.use(EmojiPickerPlugin);

new Vue({
	el: '#app',
	template: `
  <div id='container'>
    <ejs-emojipicker :popupWidth="300" popupHeight="320px"></ejs-emojipicker>
  </div>
`
});
