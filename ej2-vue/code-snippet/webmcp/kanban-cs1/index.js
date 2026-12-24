import { createApp } from 'vue';
import { WebMcp, KanbanWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { KanbanComponent } from '@syncfusion/ej2-vue-kanban';

const App = {
    template: `
    <div>
        <ejs-kanban v-webmcp="webMcpOptions"
            :dataSource="dataSource"
            keyField="Status"
            :columns="columns"
            :cardSettings="cardSettings">
        </ejs-kanban>
    </div>
`,
    components: { 'ejs-kanban': KanbanComponent },
    data() {
        return {
            dataSource: [
                { Id: 'Task 1', Status: 'Open', Summary: 'Analyze the new requirements' },
                { Id: 'Task 2', Status: 'InProgress', Summary: 'Fix the login issue' },
                { Id: 'Task 3', Status: 'Close', Summary: 'Update the release notes' }
            ],
            columns: [
                { headerText: 'To Do', keyField: 'Open' },
                { headerText: 'In Progress', keyField: 'InProgress' },
                { headerText: 'Done', keyField: 'Close' }
            ],
            cardSettings: { headerField: 'Id', contentField: 'Summary' },
            webMcpOptions: {
                name: 'kanban',
                context: () => ({ userId: 'u-101', roles: ['Editor'] }),
                rolePermissions: {
                    Reader: ['kanban.cards.read', 'kanban.dialog.update', 'kanban.view.update'],
                    Editor: ['kanban.cards.create', 'kanban.cards.delete', 'kanban.cards.read', 'kanban.cards.update', 'kanban.columns.create', 'kanban.columns.delete', 'kanban.dialog.update', 'kanban.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};

WebMcp.Inject(KanbanWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
