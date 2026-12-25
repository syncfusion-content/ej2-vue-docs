<template>
    <div>
        <ejs-numerictextbox v-webmcp="webMcpOptions" :value="10" :min="0" :max="100" :step="5" placeholder="Quantity" width="250px"></ejs-numerictextbox>
    </div>
</template>
<script>
import { NumericTextBoxComponent } from '@syncfusion/ej2-vue-inputs';

export default {
    components: { 'ejs-numerictextbox': NumericTextBoxComponent },
    data() {
        return {
            webMcpOptions: {
                name: 'quantity',
                context: () => ({ userId: 'u-101', roles: ['Editor'] }),
                rolePermissions: {
                    Reader: ['numerictextbox.value.read'],
                    Editor: ['numerictextbox.settings.update', 'numerictextbox.value.read', 'numerictextbox.value.update']
                },
                fields: { value: 'public' },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};
</script>
