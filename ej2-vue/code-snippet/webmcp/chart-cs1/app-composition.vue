<template>
    <div>
        <EjsChart v-webmcp="webMcpOptions" :primaryXAxis="primaryXAxis" title="Monthly sales" :series="series"></EjsChart>
    </div>
</template>
<script setup>
import { provide } from 'vue';
import { ChartComponent as EjsChart, Category, ColumnSeries, LineSeries, Legend, Selection } from '@syncfusion/ej2-vue-charts';

const primaryXAxis = { valueType: 'Category' };
const series = [{
    type: 'Column', name: 'Sales', xName: 'month', yName: 'sales',
    dataSource: [{ month: 'Jan', sales: 35 }, { month: 'Feb', sales: 28 }, { month: 'Mar', sales: 34 }, { month: 'Apr', sales: 32 }]
}];
provide('chart', [Category, ColumnSeries, LineSeries, Legend, Selection]);
const webMcpOptions = {
    name: 'chart',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['chart.annotations.update', 'chart.axes.update', 'chart.config.read', 'chart.data.read', 'chart.selection.update', 'chart.view.update'],
        Editor: ['chart.annotations.update', 'chart.axes.update', 'chart.config.read', 'chart.data.delete', 'chart.data.export', 'chart.data.read', 'chart.data.update', 'chart.selection.update', 'chart.series.delete', 'chart.series.update', 'chart.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
};
</script>
