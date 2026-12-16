import { createApp } from 'vue';
import { WebMcp, RangeNavigatorWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { RangeNavigatorComponent, DateTime, AreaSeries, PeriodSelector } from '@syncfusion/ej2-vue-charts';

const App = {
    template: `
    <div>
        <ejs-rangenavigator v-webmcp="webMcpOptions" valueType="DateTime" :series="series"></ejs-rangenavigator>
    </div>
`,
    components: { 'ejs-rangenavigator': RangeNavigatorComponent },
    data() {
        return {
            series: [{
                type: 'Area', xName: 'x', yName: 'y',
                dataSource: Array.apply(null, Array(90)).map((v, i) => {
                    return { x: new Date(2026, 0, 1 + i), y: 20 + (i % 10) };
                })
            }],
            webMcpOptions: {
                name: 'range-selector',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['rangeNavigator.data.read', 'rangeNavigator.selection.update', 'rangeNavigator.view.read', 'rangeNavigator.view.update'],
                    Editor: ['rangeNavigator.chart.export', 'rangeNavigator.chart.print', 'rangeNavigator.data.read', 'rangeNavigator.data.update', 'rangeNavigator.selection.update', 'rangeNavigator.view.read', 'rangeNavigator.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    provide: { rangeNavigator: [DateTime, AreaSeries, PeriodSelector] }
};

WebMcp.Inject(RangeNavigatorWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
