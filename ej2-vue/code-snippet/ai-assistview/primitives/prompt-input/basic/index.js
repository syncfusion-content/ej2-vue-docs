import Vue from 'vue';
import { PromptInputPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

const App = {
  data: function () {
    return {
      messages: [],
      status: 'Ready'
    };
  },
  mounted: function () {
    this.promptInput = new PromptInputPrimitive({
      placeholder: 'Ask about this quarter\'s numbers',
      allowAttachments: true,
      maxAttachments: 5,
      showCounter: true,
      maxLength: 400,
      toolbarItems: [
        { id: 'web', text: 'Search', iconCss: 'e-icons e-search', tooltip: 'Search the web', toggle: true }
      ],
      beforeSend: (args) => {
        const text = args.payload.text;
        this.messages = this.messages.concat(text);
        this.status = 'Submitted';
        setTimeout(() => {
          this.status = 'Ready';
        }, 1000);
      },
      beforeStop: () => {
        this.status = 'Ready';
      }
    });
    this.promptInput.appendTo(this.$refs.prompt);
  },
  beforeDestroy: function () {
    this.promptInput.destroy();
  }
};

new Vue(Object.assign({
  el: '#app',
  template: `
  <div class="primitive-prompt-input">
    <div class="demo-chat">
      <div class="demo-thread" aria-live="polite">
        <div v-for="(text, index) in messages" :key="index" class="demo-msg" data-role="user">{{ text }}</div>
      </div>
      <!-- specifies the tag for render the Prompt Input primitive -->
      <div ref="prompt"></div>
    </div>
    <p>Status: {{ status }}</p>
  </div>
`
}, App));
