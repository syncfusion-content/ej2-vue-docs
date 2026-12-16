import { createApp } from 'vue';
import { WebMcp, FormBuilderWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(FormBuilderWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
