import { createApp } from 'vue';
import { WebMcp, ChartWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { ChartComponent, Category, ColumnSeries, LineSeries, Legend, Selection } from '@syncfusion/ej2-vue-charts';

const App = {
    template: `
    <div>
        <ejs-chart v-webmcp="webMcpOptions" :primaryXAxis="primaryXAxis" title="Monthly sales" :series="series"></ejs-chart>
    </div>
`,
    components: { 'ejs-chart': ChartComponent },
    data() {
        return {
            primaryXAxis: { valueType: 'Category' },
            series: [{
                type: 'Column', name: 'Sales', xName: 'month', yName: 'sales',
                dataSource: [{ month: 'Jan', sales: 35 }, { month: 'Feb', sales: 28 }, { month: 'Mar', sales: 34 }, { month: 'Apr', sales: 32 }]
            }],
            webMcpOptions: {
                name: 'chart',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['chart.annotations.update', 'chart.axes.update', 'chart.config.read', 'chart.data.read', 'chart.selection.update', 'chart.view.update'],
                    Editor: ['chart.annotations.update', 'chart.axes.update', 'chart.config.read', 'chart.data.delete', 'chart.data.export', 'chart.data.read', 'chart.data.update', 'chart.selection.update', 'chart.series.delete', 'chart.series.update', 'chart.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    provide: { chart: [Category, ColumnSeries, LineSeries, Legend, Selection] }
};

WebMcp.Inject(ChartWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
