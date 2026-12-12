import Vue from 'vue';
import { EmojiPickerPlugin } from "@syncfusion/ej2-vue-emoji-picker";
Vue.use(EmojiPickerPlugin);

new Vue({
	el: '#app',
	template: `
  <div id='container'>
    <ejs-emojipicker :itemTemplate="itemTemplate"></ejs-emojipicker>
  </div>
`,
	data() {
		return {
      itemTemplate: '<span class="e-custom-emoji" title="${name}">${value}</span>'
		};
	}
});
