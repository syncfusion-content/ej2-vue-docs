import { createApp } from 'vue';
import { WebMcp, RibbonWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(RibbonWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
