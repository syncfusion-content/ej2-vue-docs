<template>
    <div id="app">
        <div id="container" style="margin:50px auto 0; width:250px;">
            <h4>Select an employee:</h4>
            <ejs-listbox :dataSource='itemData' :fields='fields' :enableVirtualization='true' height='300px'></ejs-listbox>
        </div>
    </div>
</template>
<script>
import { ListBoxComponent, VirtualScroll } from "@syncfusion/ej2-vue-dropdowns";

const firstNames = [
    'John', 'Emma', 'Michael', 'Sophia', 'Daniel', 'Olivia', 'James', 'Ava',
    'William', 'Isabella', 'Benjamin', 'Mia', 'Lucas', 'Charlotte', 'Henry',
    'Amelia', 'Alexander', 'Harper', 'Ethan', 'Evelyn', 'Noah', 'Abigail',
    'Liam', 'Ella', 'Mason'
];

const lastNames = [
    'Anderson', 'Wilson', 'Brown', 'Davis', 'Miller', 'Moore', 'Taylor',
    'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia',
    'Martinez', 'Robinson', 'Clark', 'Lewis', 'Lee', 'Walker', 'Hall',
    'Allen', 'Young', 'King', 'Scott'
];

const records = [];
for (let i = 1; i <= 150; i++) {
    records.push({
        id: 'emp' + i,
        text: `${firstNames[(i - 1) % firstNames.length]} ${lastNames[Math.floor((i - 1) / firstNames.length) % lastNames.length]}`
    });
}

export default {
    name: "App",
    components: {
        "ejs-listbox": ListBoxComponent
    },
    data() {
        return {
            itemData: records,
            fields: { text: 'text', value: 'id' }
        }
    },
    // Injects the VirtualScroll module into the ListBox
    provide: {
        listbox: [VirtualScroll]
    }
}
</script>
<style>
@import "../node_modules/@syncfusion/ej2-material3-theme/styles/list-box/index.css";
</style>
