<template>
    <div>
        <EjsSwitch v-webmcp="webMcpOptions" :checked="true" onLabel="On" offLabel="Off"></EjsSwitch>
    </div>
</template>
<script setup>
import { SwitchComponent as EjsSwitch } from '@syncfusion/ej2-vue-buttons';

const webMcpOptions = {
    name: 'switch',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['switch.labels.update', 'switch.state.read'],
        Editor: ['switch.labels.update', 'switch.settings.update', 'switch.state.read', 'switch.state.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
};
</script>
