<template>
    <div>
        <ejs-chart v-webmcp="webMcpOptions" :primaryXAxis="primaryXAxis" title="Monthly sales" :series="series"></ejs-chart>
    </div>
</template>
<script>
import { ChartComponent, Category, ColumnSeries, LineSeries, Legend, Selection } from '@syncfusion/ej2-vue-charts';

export default {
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
</script>
