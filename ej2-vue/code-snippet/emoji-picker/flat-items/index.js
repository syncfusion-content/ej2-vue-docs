import Vue from 'vue';
import { EmojiPickerPlugin } from "@syncfusion/ej2-vue-emoji-picker";
Vue.use(EmojiPickerPlugin);

new Vue({
	el: '#app',
	template: `
  <div id='container'>
    <ejs-emojipicker :items="items" :enableSearch="false" :showRecent="false"></ejs-emojipicker>
  </div>
`,
	data() {
		return {
      items: [
          { value: '👍', name: 'thumbs up', keywords: ['like', 'yes'] },
          { value: '❤️', name: 'red heart', keywords: ['love'] },
          { value: '😂', name: 'face with tears of joy', keywords: ['laugh'] },
          { value: '😮', name: 'face with open mouth', keywords: ['wow', 'surprise'] },
          { value: '😢', name: 'crying face', keywords: ['sad'] },
          { value: '🎉', name: 'party popper', keywords: ['celebrate', 'tada'] }
      ]
		};
	}
});
