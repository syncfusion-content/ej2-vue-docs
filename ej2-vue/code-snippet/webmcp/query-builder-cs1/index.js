import { createApp } from 'vue';
import { WebMcp, QueryBuilderWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { QueryBuilderComponent } from '@syncfusion/ej2-vue-querybuilder';

const App = {
    template: `
    <div>
        <ejs-querybuilder v-webmcp="webMcpOptions" :columns="columns" :rule="rule"></ejs-querybuilder>
    </div>
`,
    components: { 'ejs-querybuilder': QueryBuilderComponent },
    data() {
        return {
            columns: [
                { field: 'EmployeeID', label: 'Employee ID', type: 'number' },
                { field: 'City', label: 'City', type: 'string' }
            ],
            rule: { condition: 'and', rules: [{ field: 'City', label: 'City', operator: 'equal', type: 'string', value: 'Seattle' }] },
            webMcpOptions: {
                name: 'query-builder',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['querybuilder.data.read', 'querybuilder.fields.read', 'querybuilder.query.read', 'querybuilder.rules.read', 'querybuilder.view.update'],
                    Editor: ['querybuilder.data.read', 'querybuilder.fields.read', 'querybuilder.query.read', 'querybuilder.rules.delete', 'querybuilder.rules.lock', 'querybuilder.rules.read', 'querybuilder.rules.update', 'querybuilder.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};

WebMcp.Inject(QueryBuilderWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
