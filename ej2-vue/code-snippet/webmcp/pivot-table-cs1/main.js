import { createApp } from 'vue';
import { WebMcp, PivotViewWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(PivotViewWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
