import { createApp } from 'vue';
import { WebMcp, FormRendererWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(FormRendererWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
