<template>
    <div>
        <EjsNumericTextBox v-webmcp="webMcpOptions" :value="10" :min="0" :max="100" :step="5" placeholder="Quantity" width="250px"></EjsNumericTextBox>
    </div>
</template>
<script setup>
import { NumericTextBoxComponent as EjsNumericTextBox } from '@syncfusion/ej2-vue-inputs';

const webMcpOptions = {
    name: 'quantity',
    context: () => ({ userId: 'u-101', roles: ['Editor'] }),
    rolePermissions: {
        Reader: ['numerictextbox.value.read'],
        Editor: ['numerictextbox.settings.update', 'numerictextbox.value.read', 'numerictextbox.value.update']
    },
    fields: { value: 'public' },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
};
</script>
