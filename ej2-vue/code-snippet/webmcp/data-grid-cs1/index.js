import { createApp } from 'vue';
import { WebMcp, GridWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { GridComponent, Sort, Filter, Edit, Toolbar } from '@syncfusion/ej2-vue-grids';

const orders = [
    { OrderID: 10248, CustomerName: 'Paul Henriot', ShipCity: 'Reims', Freight: 32.38, Email: 'paul@example.com' },
    { OrderID: 10249, CustomerName: 'Karin Josephs', ShipCity: 'London', Freight: 11.61, Email: 'karin@example.com' },
    { OrderID: 10250, CustomerName: 'Mario Pontes', ShipCity: 'Rio de Janeiro', Freight: 65.83, Email: 'mario@example.com' },
    { OrderID: 10251, CustomerName: 'Mary Saveley', ShipCity: 'London', Freight: 41.34, Email: 'mary@example.com' }
];

const App = {
    template: `
    <div>
        <ejs-grid v-webmcp="webMcpOptions"
            :dataSource="orders"
            :allowSorting="true"
            :allowFiltering="true"
            :editSettings="editSettings"
            :toolbar="toolbar"
            :columns="columns">
        </ejs-grid>
    </div>
`,
    components: { 'ejs-grid': GridComponent },
    data() {
        return {
            orders,
            editSettings: { allowEditing: true, allowAdding: true, allowDeleting: true },
            toolbar: ['Add', 'Edit', 'Delete', 'Update', 'Cancel'],
            columns: [
                { field: 'OrderID', headerText: 'Order ID', isPrimaryKey: true, width: 100 },
                { field: 'CustomerName', headerText: 'Customer', width: 150 },
                { field: 'ShipCity', headerText: 'Ship City', width: 130 },
                { field: 'Freight', headerText: 'Freight', format: 'C2', editType: 'numericedit', width: 100 }
            ],
            webMcpOptions: {
                name: 'orders',
                context: () => ({ userId: 'u-101', roles: ['Editor'] }),
                rolePermissions: {
                    Reader: ['grid.columns.read', 'grid.data.read', 'grid.rows.read', 'grid.selection.update', 'grid.view.update'],
                    Editor: ['grid.columns.read', 'grid.data.read', 'grid.rows.create', 'grid.rows.delete', 'grid.rows.export', 'grid.rows.read', 'grid.rows.update', 'grid.selection.update', 'grid.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    provide: { grid: [Sort, Filter, Edit, Toolbar] }
};

WebMcp.Inject(GridWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
