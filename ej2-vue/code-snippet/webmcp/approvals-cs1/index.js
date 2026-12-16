import { createApp } from 'vue';
import { WebMcp, GridWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { GridComponent, Sort, Filter, Page, Edit } from '@syncfusion/ej2-vue-grids';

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
            :allowPaging="true"
            :editSettings="editSettings"
            :columns="columns">
        </ejs-grid>
    </div>
`,
    components: { 'ejs-grid': GridComponent },
    data() {
        return {
            orders,
            editSettings: { allowEditing: true },
            columns: [
                { field: 'OrderID', headerText: 'Order ID', isPrimaryKey: true, width: 100 },
                { field: 'CustomerName', headerText: 'Customer', width: 150 },
                { field: 'ShipCity', headerText: 'Ship City', width: 130 },
                { field: 'Freight', headerText: 'Freight', format: 'C2', width: 100 }
            ],
            webMcpOptions: {
                name: 'orders',
                context: () => ({ userId: 'u-101', roles: ['Editor'] }),
                rolePermissions: {
                    Editor: ['grid.data.read', 'grid.view.update', 'grid.rows.update']
                },
                fields: { OrderID: 'public', CustomerName: 'public', ShipCity: 'public', Freight: 'public' },
                onApprove: async (request) => confirm(`Allow ${request.tool} on ${request.affectedCount} item(s)?`)
            }
        };
    },
    provide: { grid: [Sort, Filter, Page, Edit] }
};

WebMcp.Inject(GridWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
