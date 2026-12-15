import Vue from 'vue';
import { EmojiPickerPlugin } from "@syncfusion/ej2-vue-emoji-picker";
Vue.use(EmojiPickerPlugin);

new Vue({
	el: '#app',
	template: `
  <div id='container'>
    <div class="method-buttons">
        <button class="e-btn" @click="showPopup">Show</button>
        <button class="e-btn" @click="hidePopup">Hide</button>
        <button class="e-btn" @click="togglePopup">Toggle</button>
    </div>
    <ejs-emojipicker ref="emojiPicker"></ejs-emojipicker>
  </div>
`,
	methods: {
    showPopup: function () {
        this.$refs.emojiPicker.ej2Instances.show();
    },
    hidePopup: function () {
        this.$refs.emojiPicker.ej2Instances.hide();
    },
    togglePopup: function () {
        this.$refs.emojiPicker.ej2Instances.toggle();
    }
	}
});
