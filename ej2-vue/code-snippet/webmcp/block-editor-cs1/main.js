import { createApp } from 'vue';
import { WebMcp, BlockEditorWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(BlockEditorWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
