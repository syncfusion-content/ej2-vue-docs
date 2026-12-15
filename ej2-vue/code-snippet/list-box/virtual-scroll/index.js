import Vue from 'vue';
import { ListBoxPlugin } from '@syncfusion/ej2-vue-dropdowns';
import { ListBox, VirtualScroll } from '@syncfusion/ej2-dropdowns';

ListBox.Inject(VirtualScroll);
Vue.use(ListBoxPlugin);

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

new Vue({
    el: '#app',
    template: `
<div id="app">
    <div id="container" style="margin:50px auto 0; width:250px;">
        <h4>Select an employee:</h4>
        <ejs-listbox :dataSource='itemData' :fields='fields' :enableVirtualization='true' height='300px'></ejs-listbox>
    </div>
</div>
`,
    data() {
        return {
            itemData: records,
            fields: { text: 'text', value: 'id' }
        };
    }
});
