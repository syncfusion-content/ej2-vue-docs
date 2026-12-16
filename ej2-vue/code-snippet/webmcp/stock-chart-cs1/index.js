import { createApp } from 'vue';
import { WebMcp, StockChartWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { StockChartComponent, DateTime, CandleSeries, LineSeries, HiloSeries, SmaIndicator, Trendlines, Export } from '@syncfusion/ej2-vue-charts';

const App = {
    template: `
    <div>
        <ejs-stockchart v-webmcp="webMcpOptions" :primaryXAxis="primaryXAxis" height="400px" :series="series"></ejs-stockchart>
    </div>
`,
    components: { 'ejs-stockchart': StockChartComponent },
    data() {
        return {
            primaryXAxis: { valueType: 'DateTime' },
            series: [{
                type: 'Candle', xName: 'x', open: 'open', high: 'high', low: 'low', close: 'close', volume: 'volume',
                dataSource: Array.apply(null, Array(60)).map((v, i) => {
                    return { x: new Date(2026, 0, 1 + i), open: 100 + i, high: 105 + i, low: 95 + i, close: 102 + i, volume: 1000 + i };
                })
            }],
            webMcpOptions: {
                name: 'stock-chart',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['stockChart.config.read', 'stockChart.data.read', 'stockChart.view.update'],
                    Editor: ['stockChart.config.read', 'stockChart.data.read', 'stockChart.data.replace', 'stockChart.data.update', 'stockChart.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    provide: { stockChart: [DateTime, CandleSeries, LineSeries, HiloSeries, SmaIndicator, Trendlines, Export] }
};

WebMcp.Inject(StockChartWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
