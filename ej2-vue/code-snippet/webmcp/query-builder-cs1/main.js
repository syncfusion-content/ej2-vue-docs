import { createApp } from 'vue';
import { WebMcp, QueryBuilderWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import App from './App.vue';

WebMcp.Inject(QueryBuilderWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
