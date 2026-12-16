import { createApp } from 'vue';
import { WebMcp, TreeGridWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { TreeGridComponent, Sort, Filter, Page } from '@syncfusion/ej2-vue-treegrid';

const App = {
    template: `
    <div>
        <ejs-treegrid v-webmcp="webMcpOptions"
            :dataSource="dataSource"
            childMapping="subtasks"
            :treeColumnIndex="1"
            :allowSorting="true"
            :allowFiltering="true"
            :columns="columns">
        </ejs-treegrid>
    </div>
`,
    components: { 'ejs-treegrid': TreeGridComponent },
    data() {
        return {
            dataSource: [
                { TaskID: 1, TaskName: 'Planning', Owner: 'Ann', Progress: 60, subtasks: [
                    { TaskID: 2, TaskName: 'Plan timeline', Owner: 'Bob', Progress: 100 },
                    { TaskID: 3, TaskName: 'Plan budget', Owner: 'Cy', Progress: 20 }
                ] },
                { TaskID: 4, TaskName: 'Design', Owner: 'Dee', Progress: 10, subtasks: [
                    { TaskID: 5, TaskName: 'Software specification', Owner: 'Ann', Progress: 0 }
                ] }
            ],
            columns: [
                { field: 'TaskID', headerText: 'Task ID', isPrimaryKey: true, width: 90, textAlign: 'Right' },
                { field: 'TaskName', headerText: 'Task Name', width: 180 },
                { field: 'Owner', headerText: 'Owner', width: 100 },
                { field: 'Progress', headerText: 'Progress', width: 100, textAlign: 'Right' }
            ],
            webMcpOptions: {
                name: 'tree-grid',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['treegrid.columns.read', 'treegrid.data.read', 'treegrid.rows.read', 'treegrid.selection.update', 'treegrid.view.update'],
                    Editor: ['treegrid.columns.read', 'treegrid.data.read', 'treegrid.rows.create', 'treegrid.rows.delete', 'treegrid.rows.export', 'treegrid.rows.read', 'treegrid.rows.update', 'treegrid.selection.update', 'treegrid.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    provide: { treegrid: [Sort, Filter, Page] }
};

WebMcp.Inject(TreeGridWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
