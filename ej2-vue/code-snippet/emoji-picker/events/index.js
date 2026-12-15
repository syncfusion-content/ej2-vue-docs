import Vue from 'vue';
import { EmojiPickerPlugin } from "@syncfusion/ej2-vue-emoji-picker";
Vue.use(EmojiPickerPlugin);

new Vue({
	el: '#app',
	template: `
  <div id='container'>
    <ejs-emojipicker @created="onCreated" @before-open="onBeforeOpen" @open="onOpen" @before-close="onBeforeClose" @close="onClose" @select="onSelect" @search="onSearch" @destroyed="onDestroyed"></ejs-emojipicker>
  </div>
`,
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
});
