import { createApp } from 'vue';
import { WebMcp, DocumentEditorWebMcp, vWebmcp } from '@syncfusion/ej2-vue-webmcp';
import { DocumentEditorComponent, Editor, Selection, Search, EditorHistory, SfdtExport } from '@syncfusion/ej2-vue-documenteditor';

// A 50-line sales report in SFDT, the DOCX Editor's JSON format, with the bookmarks "Summary" and "NextSteps".
const title = (text) => ({ paragraphFormat: { afterSpacing: 12 }, inlines: [{ characterFormat: { bold: true, fontSize: 20 }, text }] });
const heading = (text) => ({ paragraphFormat: { beforeSpacing: 12 }, inlines: [{ characterFormat: { bold: true, fontSize: 14 }, text }] });
const line = (text) => ({ inlines: [{ text }] });
const bookmarked = (name, text) => ({ inlines: [{ bookmarkType: 0, name }, { text }, { bookmarkType: 1, name }] });
const sfdt = {
    sections: [{
        blocks: [
            title('Quarterly Sales Report'),
            line('Prepared by the Sales Operations team for Q3 2026.'),
            heading('Summary'),
            bookmarked('Summary', 'Sales grew by 12% this quarter, led by strong demand in Europe and Asia.'),
            line('Total revenue reached $4.8 million, up from $4.3 million last quarter.'),
            line('New customers made up 35% of revenue, the highest share this year.'),
            heading('Revenue by region'),
            line('North America: $1.9 million, up 6% from last quarter.'),
            line('Europe: $1.5 million, up 18%, driven by new retail partners.'),
            line('Asia: $1.1 million, up 21%, with strong growth in Japan and India.'),
            line('Latin America: $0.3 million, flat compared with last quarter.'),
            heading('Revenue by product'),
            line('Software licenses: $2.2 million, 46% of total revenue.'),
            line('Subscriptions: $1.6 million, 33% of total revenue.'),
            line('Support and services: $0.7 million, 15% of total revenue.'),
            line('Training: $0.3 million, 6% of total revenue.'),
            heading('Top customers'),
            line('Northwind Traders renewed a three-year enterprise agreement.'),
            line('Contoso Retail expanded from 200 to 650 user licenses.'),
            line('Fabrikam Inc. signed its first subscription contract.'),
            line('Adventure Works added support for two new regional offices.'),
            heading('Sales team'),
            line('The team closed 142 deals, compared with 118 last quarter.'),
            line('The average deal size grew from $31,000 to $34,000.'),
            line('The average sales cycle shortened from 48 days to 41 days.'),
            line('Four new account managers joined the Asia team.'),
            heading('Marketing'),
            line('Marketing generated 2,300 qualified leads, up 15%.'),
            line('The spring webinar series brought in 410 new leads.'),
            line('Email campaigns had an average open rate of 27%.'),
            line('Paid search costs fell by 9% while leads stayed steady.'),
            heading('Challenges'),
            line('Discounts in Latin America reduced the average margin by 3%.'),
            line('Two large deals in North America moved to next quarter.'),
            line('Hiring in Europe took longer than planned.'),
            line('Support requests grew faster than the support team.'),
            heading('Customer feedback'),
            line('Customer satisfaction scored 4.5 out of 5, up from 4.3.'),
            line('Customers praised the new reporting features.'),
            line('Several customers asked for faster onboarding.'),
            heading('Next steps'),
            bookmarked('NextSteps', 'Expand the sales team in Asia by six people.'),
            line('Review pricing in Europe before the next quarter.'),
            line('Launch a partner program in Latin America.'),
            line('Hire three more support engineers.'),
            line('Shorten onboarding for new customers to two weeks.'),
            heading('Targets for next quarter'),
            line('Grow total revenue to $5.3 million.'),
            line('Reach 160 closed deals.'),
            line('Keep customer satisfaction at 4.5 or higher.')
        ]
    }]
};

const App = {
    template: `
    <div>
        <ejs-documenteditor ref="documentEditor" v-webmcp="webMcpOptions"
            height="400px"
            :isReadOnly="false"
            :enableEditor="true"
            :enableSelection="true"
            :enableSearch="true"
            :enableEditorHistory="true"
            :enableSfdtExport="true"
            @created="onCreated">
        </ejs-documenteditor>
    </div>
`,
    components: { 'ejs-documenteditor': DocumentEditorComponent },
    data() {
        return {
            webMcpOptions: {
                name: 'docx-editor',
                context: () => ({ userId: 'u-101', roles: ['Reader'] }),
                rolePermissions: {
                    Reader: ['documenteditor.bookmarks.read', 'documenteditor.content.read', 'documenteditor.document.read', 'documenteditor.selection.update', 'documenteditor.settings.update', 'documenteditor.view.update'],
                    Editor: ['documenteditor.bookmarks.create', 'documenteditor.bookmarks.read', 'documenteditor.content.read', 'documenteditor.content.update', 'documenteditor.document.export', 'documenteditor.document.print', 'documenteditor.document.read', 'documenteditor.format.update', 'documenteditor.protection.delete', 'documenteditor.protection.update', 'documenteditor.selection.update', 'documenteditor.settings.update', 'documenteditor.view.update']
                },
                onApprove: async (request) => confirm(`Allow ${request.tool}?`)
            }
        };
    },
    methods: {
        onCreated() {
            this.$refs.documentEditor.ej2Instances.open(JSON.stringify(sfdt));
        }
    },
    provide: { DocumentEditor: [Editor, Selection, Search, EditorHistory, SfdtExport] }
};

WebMcp.Inject(DocumentEditorWebMcp);
createApp(App).directive('webmcp', vWebmcp).mount('#app');
