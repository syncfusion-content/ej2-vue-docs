import { createApp } from 'vue';
import { WebMcp, SankeyWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(SankeyWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
