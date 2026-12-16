<template>
    <div>
        <EjsAccumulationChart v-webmcp="webMcpOptions" title="Sales by region" :series="series"></EjsAccumulationChart>
    </div>
</template>
<script setup>
import { provide } from 'vue';
import { AccumulationChartComponent as EjsAccumulationChart, AccumulationLegend, AccumulationSelection, Export } from '@syncfusion/ej2-vue-charts';

const series = [{
    xName: 'region', yName: 'sales',
    dataSource: [{ region: 'Asia', sales: 40 }, { region: 'Europe', sales: 30 }, { region: 'America', sales: 30 }]
}];
provide('accumulationchart', [AccumulationLegend, AccumulationSelection, Export]);
const webMcpOptions = {
    name: 'accumulation-chart',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['accumulationchart.chart.read', 'accumulationchart.points.read', 'accumulationchart.selection.update', 'accumulationchart.series.update', 'accumulationchart.view.update'],
        Editor: ['accumulationchart.chart.export', 'accumulationchart.chart.read', 'accumulationchart.data.update', 'accumulationchart.points.read', 'accumulationchart.selection.update', 'accumulationchart.series.update', 'accumulationchart.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
};
</script>
