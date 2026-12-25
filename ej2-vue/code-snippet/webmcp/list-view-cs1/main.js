import { createApp } from 'vue';
import { WebMcp, ListViewWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(ListViewWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
