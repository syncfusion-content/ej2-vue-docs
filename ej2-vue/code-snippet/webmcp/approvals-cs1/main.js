import { createApp } from 'vue';
import { WebMcp, GridWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(GridWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
