import Vue from 'vue';
import { EmojiPickerPlugin } from "@syncfusion/ej2-vue-emoji-picker";
Vue.use(EmojiPickerPlugin);

new Vue({
	el: '#app',
	template: `
  <div id='container'>
    <button id="emoji-trigger" class="e-btn" @click="onTriggerClick">Add reaction</button>
    <ejs-emojipicker ref="emojiPicker" :showButton="false" relateTo="#emoji-trigger"></ejs-emojipicker>
  </div>
`,
	methods: {
    onTriggerClick: function () {
        // Opens or closes the popup from the custom trigger.
        this.$refs.emojiPicker.ej2Instances.toggle();
    }
	}
});
