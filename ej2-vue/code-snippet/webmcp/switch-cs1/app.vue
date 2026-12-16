<template>
    <div>
        <ejs-switch v-webmcp="webMcpOptions" :checked="true" onLabel="On" offLabel="Off"></ejs-switch>
    </div>
</template>
<script>
import { SwitchComponent } from '@syncfusion/ej2-vue-buttons';

export default {
    components: { 'ejs-switch': SwitchComponent },
    data() {
        return {
            webMcpOptions: {
                name: 'switch',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['switch.labels.update', 'switch.state.read'],
                    Editor: ['switch.labels.update', 'switch.settings.update', 'switch.state.read', 'switch.state.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};
</script>
