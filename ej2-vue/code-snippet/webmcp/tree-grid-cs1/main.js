import { createApp } from 'vue';
import { WebMcp, TreeGridWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(TreeGridWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
