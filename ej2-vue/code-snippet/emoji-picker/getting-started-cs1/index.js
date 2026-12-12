import Vue from 'vue';
import { EmojiPickerPlugin } from "@syncfusion/ej2-vue-emoji-picker";
import { enableRipple } from '@syncfusion/ej2-base';
enableRipple(true);
Vue.use(EmojiPickerPlugin);

new Vue({
	el: '#app',
	template: `
    <div id='container'>
        <ejs-emojipicker></ejs-emojipicker>
    </div>
`,

});
