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

<script setup>
  import { RibbonComponent as EjsRibbon, RibbonGroupDirective as ERibbonGroup, RibbonGroupsDirective as ERibbonGroups, RibbonCollectionsDirective as ERibbonCollections, RibbonCollectionDirective as ERibbonCollection, RibbonItemsDirective as ERibbonItems, RibbonItemDirective as ERibbonItem, RibbonTabsDirective as ERibbonTabs, RibbonTabDirective as ERibbonTab, RibbonOverflowPriority } from "@syncfusion/ej2-vue-ribbon";

  const critical = RibbonOverflowPriority.Critical;
  const high = RibbonOverflowPriority.High;
  const medium = RibbonOverflowPriority.Medium;
  const low = RibbonOverflowPriority.Low;
  const overflowFirst = RibbonOverflowPriority.OverflowFirst;

  const undoButton = { iconCss: "e-icons e-undo", content: "Undo" };
  const redoButton = { iconCss: "e-icons e-redo", content: "Redo" };
  const pasteButton = {
    iconCss: "e-icons e-paste",
    content: "Paste",
    items: [{ text: "Keep Source Formatting" }, { text: "Merge Formatting" }, { text: "Keep Text Only" }]
  };
  const cutButton = { iconCss: "e-icons e-cut", content: "Cut" };
  const copyButton = { iconCss: "e-icons e-copy", content: "Copy" };
  const boldButton = { iconCss: "e-icons e-bold", content: "Bold" };
  const italicButton = { iconCss: "e-icons e-italic", content: "Italic" };
  const underlineButton = { iconCss: "e-icons e-underline", content: "Underline" };
  const decreaseIndentButton = { iconCss: "e-icons e-decrease-indent", content: "Decrease Indent" };
  const increaseIndentButton = { iconCss: "e-icons e-increase-indent", content: "Increase Indent" };
  const paragraphButton = { iconCss: "e-icons e-paragraph", content: "Paragraph" };
  const alignLeftButton = { iconCss: "e-icons e-align-left", content: "Align Left" };
  const alignCenterButton = { iconCss: "e-icons e-align-center", content: "Align Center" };
  const readModeButton = { iconCss: "e-icons e-reading-view", content: "Read Mode" };
  const printLayoutButton = { iconCss: "e-icons e-print", content: "Print Layout" };
  const zoomInButton = { iconCss: "e-icons e-zoom-in", content: "Zoom In" };
  const zoomOutButton = { iconCss: "e-icons e-zoom-out", content: "Zoom Out" };
  const findButton = { iconCss: "e-icons e-search", content: "Find" };
  const replaceButton = { iconCss: "e-icons e-replace", content: "Replace" };
  const selectButton = { iconCss: "e-icons e-mouse-pointer", content: "Select" };
  const tableButton = { iconCss: "e-icons e-table", content: "Table" };
  const newCommentButton = { iconCss: "e-icons e-comment-add", content: "New Comment" };
  const linkButton = { iconCss: "e-icons e-link", content: "Link" };

  const undoTip = { title: "Undo", content: "overflowPriority: Critical" };
  const redoTip = { title: "Redo", content: "overflowPriority: High" };
  const pasteTip = { title: "Paste", content: "overflowPriority: High" };
  const cutTip = { title: "Cut", content: "overflowPriority: Low" };
  const copyTip = { title: "Copy", content: "overflowPriority: OverflowFirst" };
  const boldTip = { title: "Bold", content: "overflowPriority: Critical" };
  const italicTip = { title: "Italic", content: "overflowPriority: Critical" };
  const underlineTip = { title: "Underline", content: "overflowPriority: Medium" };
  const decreaseIndentTip = { title: "Decrease Indent", content: "overflowPriority: Low" };
  const increaseIndentTip = { title: "Increase Indent", content: "overflowPriority: OverflowFirst" };
  const paragraphTip = { title: "Paragraph", content: "overflowPriority: Medium" };
  const alignLeftTip = { title: "Align Left", content: "overflowPriority: High" };
  const alignCenterTip = { title: "Align Center", content: "overflowPriority: Critical" };
  const readModeTip = { title: "Read Mode", content: "overflowPriority: Low" };
  const printLayoutTip = { title: "Print Layout", content: "overflowPriority: Medium" };
  const zoomInTip = { title: "Zoom In", content: "overflowPriority: High" };
  const zoomOutTip = { title: "Zoom Out", content: "overflowPriority: Critical" };
  const findTip = { title: "Find", content: "overflowPriority: High" };
  const replaceTip = { title: "Replace", content: "overflowPriority: Medium" };
  const selectTip = { title: "Select", content: "overflowPriority: Low" };
  const tableTip = { title: "Table", content: "overflowPriority: OverflowFirst" };
  const newCommentTip = { title: "New Comment", content: "overflowPriority: Critical" };
  const linkTip = { title: "Link", content: "overflowPriority: Medium" };
</script>

<style>
  @import "../node_modules/@syncfusion/ej2-material3-theme/styles/ribbon/index.css";
</style>
