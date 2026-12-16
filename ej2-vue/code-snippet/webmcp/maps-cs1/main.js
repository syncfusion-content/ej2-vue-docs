import { createApp } from 'vue';
import { WebMcp, MapsWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(MapsWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
