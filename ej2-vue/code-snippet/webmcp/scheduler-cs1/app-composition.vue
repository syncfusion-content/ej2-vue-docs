<template>
    <div>
        <EjsSchedule v-webmcp="webMcpOptions"
            height="450px"
            :selectedDate="selectedDate"
            :eventSettings="eventSettings">
        </EjsSchedule>
    </div>
</template>
<script setup>
import { provide } from 'vue';
import { ScheduleComponent as EjsSchedule, Day, Week, Month } from '@syncfusion/ej2-vue-schedule';

const selectedDate = new Date(2026, 3, 6);
const eventSettings = {
    dataSource: [
        { Id: 1, Subject: 'Team stand-up', StartTime: new Date(2026, 3, 6, 9, 0), EndTime: new Date(2026, 3, 6, 9, 30) },
        { Id: 2, Subject: 'Design review', StartTime: new Date(2026, 3, 7, 11, 0), EndTime: new Date(2026, 3, 7, 12, 0) },
        { Id: 3, Subject: 'Client call', StartTime: new Date(2026, 3, 8, 15, 0), EndTime: new Date(2026, 3, 8, 16, 0) }
    ]
};
provide('schedule', [Day, Week, Month]);
const webMcpOptions = {
    name: 'scheduler',
    context: () => ({ userId: 'u-101', roles: ['Reader'] }),
    rolePermissions: {
        Reader: ['schedule.view.update'],
        Editor: ['schedule.events.create', 'schedule.events.delete', 'schedule.events.update', 'schedule.view.update']
    },
    onApprove: async (request) => confirm(`Allow ${request.tool}?`)
};
</script>
