import { createApp } from 'vue';
import { WebMcp, AccumulationChartWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { AccumulationChartComponent, AccumulationLegend, AccumulationSelection, Export } from '@syncfusion/ej2-vue-charts';

const App = {
    template: `
    <div>
        <ejs-accumulationchart v-webmcp="webMcpOptions" title="Sales by region" :series="series"></ejs-accumulationchart>
    </div>
`,
    components: { 'ejs-accumulationchart': AccumulationChartComponent },
    data() {
        return {
            series: [{
                xName: 'region', yName: 'sales',
                dataSource: [{ region: 'Asia', sales: 40 }, { region: 'Europe', sales: 30 }, { region: 'America', sales: 30 }]
            }],
            webMcpOptions: {
                name: 'accumulation-chart',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['accumulationchart.chart.read', 'accumulationchart.points.read', 'accumulationchart.selection.update', 'accumulationchart.series.update', 'accumulationchart.view.update'],
                    Editor: ['accumulationchart.chart.export', 'accumulationchart.chart.read', 'accumulationchart.data.update', 'accumulationchart.points.read', 'accumulationchart.selection.update', 'accumulationchart.series.update', 'accumulationchart.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    provide: { accumulationchart: [AccumulationLegend, AccumulationSelection, Export] }
};

WebMcp.Inject(AccumulationChartWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
