<template>
    <div>
        <EjsSankey v-webmcp="webMcpOptions" height="350px" :nodes="nodes" :links="links"></EjsSankey>
    </div>
</template>
<script setup>
import { SankeyComponent as EjsSankey } from '@syncfusion/ej2-vue-charts';

const nodes = [{ id: 'Solar', label: { text: 'Solar' } }, { id: 'Wind', label: { text: 'Wind' } }, { id: 'Grid', label: { text: 'Grid' } }];
const links = [{ sourceId: 'Solar', targetId: 'Grid', value: 40 }, { sourceId: 'Wind', targetId: 'Grid', value: 25 }];
const webMcpOptions = {
    name: 'sankey-chart',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['sankey.info.read', 'sankey.links.read', 'sankey.nodes.read'],
        Editor: ['sankey.data.replace', 'sankey.info.read', 'sankey.links.create', 'sankey.links.delete', 'sankey.links.read', 'sankey.links.update', 'sankey.nodes.create', 'sankey.nodes.delete', 'sankey.nodes.read']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
};
</script>
