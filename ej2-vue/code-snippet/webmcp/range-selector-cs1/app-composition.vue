<template>
    <div>
        <EjsRangeNavigator v-webmcp="webMcpOptions" valueType="DateTime" :series="series"></EjsRangeNavigator>
    </div>
</template>
<script setup>
import { provide } from 'vue';
import { RangeNavigatorComponent as EjsRangeNavigator, DateTime, AreaSeries, PeriodSelector } from '@syncfusion/ej2-vue-charts';

const series = [{
    type: 'Area', xName: 'x', yName: 'y',
    dataSource: Array.apply(null, Array(90)).map((v, i) => {
        return { x: new Date(2026, 0, 1 + i), y: 20 + (i % 10) };
    })
}];
provide('rangeNavigator', [DateTime, AreaSeries, PeriodSelector]);
const webMcpOptions = {
    name: 'range-selector',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['rangeNavigator.data.read', 'rangeNavigator.selection.update', 'rangeNavigator.view.read', 'rangeNavigator.view.update'],
        Editor: ['rangeNavigator.chart.export', 'rangeNavigator.chart.print', 'rangeNavigator.data.read', 'rangeNavigator.data.update', 'rangeNavigator.selection.update', 'rangeNavigator.view.read', 'rangeNavigator.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
};
</script>
