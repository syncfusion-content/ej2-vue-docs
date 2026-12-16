import { createApp } from 'vue';
import { WebMcp, DocumentEditorWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(DocumentEditorWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
