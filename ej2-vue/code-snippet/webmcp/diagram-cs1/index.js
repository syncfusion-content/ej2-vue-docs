import { createApp } from 'vue';
import { WebMcp, DiagramWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { DiagramComponent } from '@syncfusion/ej2-vue-diagrams';

const App = {
    template: `
    <div>
        <ejs-diagram v-webmcp="webMcpOptions" width="100%" height="400px" :nodes="nodes" :connectors="connectors"></ejs-diagram>
    </div>
`,
    components: { 'ejs-diagram': DiagramComponent },
    data() {
        return {
            nodes: [
                { id: 'start', offsetX: 150, offsetY: 80, width: 120, height: 50, annotations: [{ content: 'Start' }] },
                { id: 'review', offsetX: 150, offsetY: 200, width: 120, height: 50, annotations: [{ content: 'Review' }] }
            ],
            connectors: [{ id: 'link1', sourceID: 'start', targetID: 'review' }],
            webMcpOptions: {
                name: 'diagram',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['diagram.content.read', 'diagram.selection.update', 'diagram.view.update'],
                    Editor: ['diagram.annotations.update', 'diagram.clipboard.update', 'diagram.connectors.create', 'diagram.content.export', 'diagram.content.load', 'diagram.content.read', 'diagram.history.delete', 'diagram.history.update', 'diagram.layers.update', 'diagram.layout.update', 'diagram.nodes.create', 'diagram.objects.delete', 'diagram.objects.update', 'diagram.ports.update', 'diagram.selection.update', 'diagram.settings.update', 'diagram.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    }
};

WebMcp.Inject(DiagramWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
