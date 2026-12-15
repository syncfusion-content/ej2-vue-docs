<template>
  <div class="primitive-conversation-manager">
    <div class="demo-shell">
      <!-- specifies the tag for render the Conversation Manager primitive as a sidebar -->
      <div ref="sidebar"></div>
      <div class="e-main-content">
        <div class="demo-bar">
          <button type="button" class="e-btn" @click="onOpen">Chats</button>
          <strong>{{ title }}</strong>
        </div>
        <div class="demo-chat" aria-live="polite">
          <p v-for="(text, index) in messages" :key="index">{{ text }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ConversationManagerPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

export default {
  data: function () {
    return {
      title: 'Plan the product launch',
      messages: ['Draft the launch checklist.', 'Review the pricing page.']
    };
  },
  mounted: function () {
    const HOUR = 3600000;
    let store = [
      { id: 'c1', title: 'Plan the product launch', updatedAt: Date.now() - HOUR, pinned: true },
      { id: 'c2', title: 'Trip to Japan in spring', updatedAt: Date.now() - 2 * HOUR },
      { id: 'c3', title: 'Weekly report draft', updatedAt: Date.now() - 3 * 24 * HOUR },
      { id: 'c4', title: 'Old budget notes', updatedAt: Date.now() - 40 * 24 * HOUR, archived: true }
    ];
    let nextId = 5;

    const manager = new ConversationManagerPrimitive({
      conversations: store.slice(),
      activeId: 'c1',
      headerTitle: 'Contoso Copilot',
      select: (args) => {
        const item = store.filter((entry) => entry.id === args.id)[0];
        this.title = item ? item.title : 'No conversation open';
        this.messages = ['Select a conversation to see its messages.'];
      },
      create: () => {
        const id = 'c' + nextId++;
        store = [{ id: id, title: 'New chat', updatedAt: Date.now() }].concat(store);
        manager.conversations = store.slice();
        manager.activeId = id;
        this.title = 'New chat';
        this.messages = [];
      },
      rename: (args) => {
        store = store.map((entry) => entry.id === args.id ? Object.assign({}, entry, { title: args.title }) : entry);
        manager.conversations = store.slice();
      },
      pin: (args) => {
        store = store.map((entry) => args.ids.indexOf(entry.id) !== -1 ? Object.assign({}, entry, { pinned: !!args.pinned }) : entry);
        manager.conversations = store.slice();
      },
      archive: (args) => {
        store = store.map((entry) => args.ids.indexOf(entry.id) !== -1 ? Object.assign({}, entry, { archived: true }) : entry);
        manager.conversations = store.slice();
      },
      restore: (args) => {
        store = store.map((entry) => args.ids.indexOf(entry.id) !== -1 ? Object.assign({}, entry, { archived: false }) : entry);
        manager.conversations = store.slice();
      },
      delete: (args) => {
        store = store.filter((entry) => args.ids.indexOf(entry.id) === -1);
        manager.conversations = store.slice();
      }
    });
    manager.appendTo(this.$refs.sidebar);
    this.manager = manager;
  },
  beforeDestroy: function () {
    this.manager.destroy();
  },
  methods: {
    onOpen: function () {
      this.manager.toggle(true);
    }
  }
};
</script>

<style>
@import '@syncfusion/ej2-tailwind3-theme/styles/primitives/index.css';
</style>
