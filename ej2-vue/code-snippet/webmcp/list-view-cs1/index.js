import { createApp } from 'vue';
import { WebMcp, ListViewWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { ListViewComponent } from '@syncfusion/ej2-vue-lists';

const App = {
    template: `
    <div>
        <ejs-listview v-webmcp="webMcpOptions" :dataSource="dataSource" :fields="fields" :showCheckBox="true"></ejs-listview>
    </div>
`,
    components: { 'ejs-listview': ListViewComponent },
    data() {
        return {
            dataSource: [
                { id: 'l1', text: 'Reply to the support ticket' },
                { id: 'l2', text: 'Review the pull request' },
                { id: 'l3', text: 'Book the meeting room' }
            ],
            fields: { id: 'id', text: 'text' },
            webMcpOptions: {
                name: 'tasks',
                context: () => ({ userId: 'u-101', roles: ['Editor'] }),
                rolePermissions: {
                    Reader: ['listview.fields.read', 'listview.items.read', 'listview.selection.read', 'listview.selection.update', 'listview.view.update'],
                    Editor: ['listview.fields.read', 'listview.items.read', 'listview.selection.read', 'listview.selection.update', 'listview.view.update']
                },
                fields: { id: 'public', text: 'public' },
                allowRawDataRead: true
            }
        };
    }
};

WebMcp.Inject(ListViewWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
