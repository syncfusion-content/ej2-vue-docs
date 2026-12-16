import { createApp } from 'vue';
import { WebMcp, FileManagerWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(FileManagerWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
