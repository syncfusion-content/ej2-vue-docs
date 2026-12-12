<template>
  <ejs-ribbon id="ribbon" activeLayout="Simplified">
    <e-ribbon-tabs>
        <e-ribbon-tab header="Home">
            <e-ribbon-groups>
                <e-ribbon-group header="Undo" groupIconCss="e-icons e-undo">
                    <e-ribbon-collections>
                        <e-ribbon-collection>
                            <e-ribbon-items>
                                <e-ribbon-item type="Button" :overflowPriority="critical" :buttonSettings="undoButton" :ribbonTooltipSettings="undoTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="high" :buttonSettings="redoButton" :ribbonTooltipSettings="redoTip">
                                </e-ribbon-item>
                            </e-ribbon-items>
                        </e-ribbon-collection>
                    </e-ribbon-collections>
                </e-ribbon-group>
                <e-ribbon-group header="Clipboard" groupIconCss="e-icons e-paste" enableGroupOverflow=true>
                    <e-ribbon-collections>
                        <e-ribbon-collection>
                            <e-ribbon-items>
                                <e-ribbon-item type="SplitButton" :overflowPriority="high" :splitButtonSettings="pasteButton" :ribbonTooltipSettings="pasteTip">
                                </e-ribbon-item>
                            </e-ribbon-items>
                        </e-ribbon-collection>
                        <e-ribbon-collection>
                            <e-ribbon-items>
                                <e-ribbon-item type="Button" :overflowPriority="low" :buttonSettings="cutButton" :ribbonTooltipSettings="cutTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="overflowFirst" :buttonSettings="copyButton" :ribbonTooltipSettings="copyTip">
                                </e-ribbon-item>
                            </e-ribbon-items>
                        </e-ribbon-collection>
                    </e-ribbon-collections>
                </e-ribbon-group>
                <e-ribbon-group header="Font" groupIconCss="e-icons e-bold" enableGroupOverflow=true>
                    <e-ribbon-collections>
                        <e-ribbon-collection>
                            <e-ribbon-items>
                                <e-ribbon-item type="Button" :overflowPriority="critical" :buttonSettings="boldButton" :ribbonTooltipSettings="boldTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="critical" :buttonSettings="italicButton" :ribbonTooltipSettings="italicTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="medium" :buttonSettings="underlineButton" :ribbonTooltipSettings="underlineTip">
                                </e-ribbon-item>
                            </e-ribbon-items>
                        </e-ribbon-collection>
                    </e-ribbon-collections>
                </e-ribbon-group>
                <e-ribbon-group header="Paragraph" groupIconCss="e-icons e-align-center">
                    <e-ribbon-collections>
                        <e-ribbon-collection>
                            <e-ribbon-items>
                                <e-ribbon-item type="Button" :overflowPriority="low" :buttonSettings="decreaseIndentButton" :ribbonTooltipSettings="decreaseIndentTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="overflowFirst" :buttonSettings="increaseIndentButton" :ribbonTooltipSettings="increaseIndentTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="medium" :buttonSettings="paragraphButton" :ribbonTooltipSettings="paragraphTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="high" :buttonSettings="alignLeftButton" :ribbonTooltipSettings="alignLeftTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="critical" :buttonSettings="alignCenterButton" :ribbonTooltipSettings="alignCenterTip">
                                </e-ribbon-item>
                            </e-ribbon-items>
                        </e-ribbon-collection>
                    </e-ribbon-collections>
                </e-ribbon-group>
                <e-ribbon-group header="View" groupIconCss="e-icons e-print">
                    <e-ribbon-collections>
                        <e-ribbon-collection>
                            <e-ribbon-items>
                                <e-ribbon-item type="Button" :overflowPriority="low" :buttonSettings="readModeButton" :ribbonTooltipSettings="readModeTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="medium" :buttonSettings="printLayoutButton" :ribbonTooltipSettings="printLayoutTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="high" :buttonSettings="zoomInButton" :ribbonTooltipSettings="zoomInTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="critical" :buttonSettings="zoomOutButton" :ribbonTooltipSettings="zoomOutTip">
                                </e-ribbon-item>
                            </e-ribbon-items>
                        </e-ribbon-collection>
                    </e-ribbon-collections>
                </e-ribbon-group>
                <e-ribbon-group header="Editing" groupIconCss="e-icons e-edit">
                    <e-ribbon-collections>
                        <e-ribbon-collection>
                            <e-ribbon-items>
                                <e-ribbon-item type="Button" :overflowPriority="high" :buttonSettings="findButton" :ribbonTooltipSettings="findTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="medium" :buttonSettings="replaceButton" :ribbonTooltipSettings="replaceTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="low" :buttonSettings="selectButton" :ribbonTooltipSettings="selectTip">
                                </e-ribbon-item>
                            </e-ribbon-items>
                        </e-ribbon-collection>
                    </e-ribbon-collections>
                </e-ribbon-group>
                <e-ribbon-group header="Insert" groupIconCss="e-icons e-table">
                    <e-ribbon-collections>
                        <e-ribbon-collection>
                            <e-ribbon-items>
                                <e-ribbon-item type="Button" :overflowPriority="overflowFirst" :buttonSettings="tableButton" :ribbonTooltipSettings="tableTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="critical" :buttonSettings="newCommentButton" :ribbonTooltipSettings="newCommentTip">
                                </e-ribbon-item>
                                <e-ribbon-item type="Button" :overflowPriority="medium" :buttonSettings="linkButton" :ribbonTooltipSettings="linkTip">
                                </e-ribbon-item>
                            </e-ribbon-items>
                        </e-ribbon-collection>
                    </e-ribbon-collections>
                </e-ribbon-group>
            </e-ribbon-groups>
        </e-ribbon-tab>
    </e-ribbon-tabs>
  </ejs-ribbon>
</template>

<script>
  import { RibbonComponent, RibbonGroupDirective, RibbonGroupsDirective, RibbonCollectionsDirective, RibbonCollectionDirective, RibbonItemsDirective, RibbonItemDirective, RibbonTabsDirective, RibbonTabDirective, RibbonOverflowPriority } from "@syncfusion/ej2-vue-ribbon";

  export default {
    name: "App",
    components: {
      "ejs-ribbon": RibbonComponent,
      "e-ribbon-tabs": RibbonTabsDirective,
      "e-ribbon-tab": RibbonTabDirective,
      "e-ribbon-groups": RibbonGroupsDirective,
      "e-ribbon-group": RibbonGroupDirective,
      "e-ribbon-collections": RibbonCollectionsDirective,
      "e-ribbon-collection": RibbonCollectionDirective,
      "e-ribbon-items": RibbonItemsDirective,
      "e-ribbon-item": RibbonItemDirective
    },

    data: function () {
      return {
        critical: RibbonOverflowPriority.Critical,
        high: RibbonOverflowPriority.High,
        medium: RibbonOverflowPriority.Medium,
        low: RibbonOverflowPriority.Low,
        overflowFirst: RibbonOverflowPriority.OverflowFirst,

        undoButton: { iconCss: "e-icons e-undo", content: "Undo" },
        redoButton: { iconCss: "e-icons e-redo", content: "Redo" },
        pasteButton: {
          iconCss: "e-icons e-paste",
          content: "Paste",
          items: [{ text: "Keep Source Formatting" }, { text: "Merge Formatting" }, { text: "Keep Text Only" }]
        },
        cutButton: { iconCss: "e-icons e-cut", content: "Cut" },
        copyButton: { iconCss: "e-icons e-copy", content: "Copy" },
        boldButton: { iconCss: "e-icons e-bold", content: "Bold" },
        italicButton: { iconCss: "e-icons e-italic", content: "Italic" },
        underlineButton: { iconCss: "e-icons e-underline", content: "Underline" },
        decreaseIndentButton: { iconCss: "e-icons e-decrease-indent", content: "Decrease Indent" },
        increaseIndentButton: { iconCss: "e-icons e-increase-indent", content: "Increase Indent" },
        paragraphButton: { iconCss: "e-icons e-paragraph", content: "Paragraph" },
        alignLeftButton: { iconCss: "e-icons e-align-left", content: "Align Left" },
        alignCenterButton: { iconCss: "e-icons e-align-center", content: "Align Center" },
        readModeButton: { iconCss: "e-icons e-reading-view", content: "Read Mode" },
        printLayoutButton: { iconCss: "e-icons e-print", content: "Print Layout" },
        zoomInButton: { iconCss: "e-icons e-zoom-in", content: "Zoom In" },
        zoomOutButton: { iconCss: "e-icons e-zoom-out", content: "Zoom Out" },
        findButton: { iconCss: "e-icons e-search", content: "Find" },
        replaceButton: { iconCss: "e-icons e-replace", content: "Replace" },
        selectButton: { iconCss: "e-icons e-mouse-pointer", content: "Select" },
        tableButton: { iconCss: "e-icons e-table", content: "Table" },
        newCommentButton: { iconCss: "e-icons e-comment-add", content: "New Comment" },
        linkButton: { iconCss: "e-icons e-link", content: "Link" },

        undoTip: { title: "Undo", content: "overflowPriority: Critical" },
        redoTip: { title: "Redo", content: "overflowPriority: High" },
        pasteTip: { title: "Paste", content: "overflowPriority: High" },
        cutTip: { title: "Cut", content: "overflowPriority: Low" },
        copyTip: { title: "Copy", content: "overflowPriority: OverflowFirst" },
        boldTip: { title: "Bold", content: "overflowPriority: Critical" },
        italicTip: { title: "Italic", content: "overflowPriority: Critical" },
        underlineTip: { title: "Underline", content: "overflowPriority: Medium" },
        decreaseIndentTip: { title: "Decrease Indent", content: "overflowPriority: Low" },
        increaseIndentTip: { title: "Increase Indent", content: "overflowPriority: OverflowFirst" },
        paragraphTip: { title: "Paragraph", content: "overflowPriority: Medium" },
        alignLeftTip: { title: "Align Left", content: "overflowPriority: High" },
        alignCenterTip: { title: "Align Center", content: "overflowPriority: Critical" },
        readModeTip: { title: "Read Mode", content: "overflowPriority: Low" },
        printLayoutTip: { title: "Print Layout", content: "overflowPriority: Medium" },
        zoomInTip: { title: "Zoom In", content: "overflowPriority: High" },
        zoomOutTip: { title: "Zoom Out", content: "overflowPriority: Critical" },
        findTip: { title: "Find", content: "overflowPriority: High" },
        replaceTip: { title: "Replace", content: "overflowPriority: Medium" },
        selectTip: { title: "Select", content: "overflowPriority: Low" },
        tableTip: { title: "Table", content: "overflowPriority: OverflowFirst" },
        newCommentTip: { title: "New Comment", content: "overflowPriority: Critical" },
        linkTip: { title: "Link", content: "overflowPriority: Medium" }
      };
    }
  };
</script>

<style>
  @import "../node_modules/@syncfusion/ej2-material3-theme/styles/ribbon/index.css";
</style>
