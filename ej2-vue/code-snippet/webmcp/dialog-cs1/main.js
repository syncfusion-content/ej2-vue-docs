import { createApp } from 'vue';
import { WebMcp, DialogWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(DialogWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
