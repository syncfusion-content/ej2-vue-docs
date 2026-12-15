import Vue from 'vue';
import { EmojiPickerPlugin } from "@syncfusion/ej2-vue-emoji-picker";
Vue.use(EmojiPickerPlugin);

new Vue({
	el: '#app',
	template: `
  <div id='container'>
    <div class="editor-row">
        <textarea id="message" ref="message" placeholder="Type a message" @blur="onBlur"></textarea>
        <ejs-emojipicker @select="onSelect" @close="onClose" :focusOnClose="false"></ejs-emojipicker>
    </div>
  </div>
`,
	data() {
		return {
      start: 0,
      end: 0
		};
	},
	methods: {
    onBlur: function () {
        // Stores the caret position before the focus moves to the popup.
        this.start = this.$refs.message.selectionStart;
        this.end = this.$refs.message.selectionEnd;
    },
    onSelect: function (args) {
        // Inserts the selected emoji at the stored caret position.
        const textarea = this.$refs.message;
        textarea.setRangeText(args.item.value, this.start, this.end, 'end');
        this.start = this.end = textarea.selectionStart;
    },
    onClose: function () {
        // Moves the focus back to the text area.
        this.$refs.message.focus();
    }
	}
});
