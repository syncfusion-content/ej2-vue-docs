import { createApp } from 'vue';
import { WebMcp, SankeyWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { SankeyComponent } from '@syncfusion/ej2-vue-charts';

const App = {
    template: `
    <div>
        <ejs-sankey v-webmcp="webMcpOptions" height="350px" :nodes="nodes" :links="links"></ejs-sankey>
    </div>
`,
    components: { 'ejs-sankey': SankeyComponent },
    data() {
        return {
            nodes: [{ id: 'Solar', label: { text: 'Solar' } }, { id: 'Wind', label: { text: 'Wind' } }, { id: 'Grid', label: { text: 'Grid' } }],
            links: [{ sourceId: 'Solar', targetId: 'Grid', value: 40 }, { sourceId: 'Wind', targetId: 'Grid', value: 25 }],
            webMcpOptions: {
                name: 'sankey-chart',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['sankey.info.read', 'sankey.links.read', 'sankey.nodes.read'],
                    Editor: ['sankey.data.replace', 'sankey.info.read', 'sankey.links.create', 'sankey.links.delete', 'sankey.links.read', 'sankey.links.update', 'sankey.nodes.create', 'sankey.nodes.delete', 'sankey.nodes.read']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};

WebMcp.Inject(SankeyWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
