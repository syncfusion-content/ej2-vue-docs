---
layout: post
title: Getting started in Vue WebMCP | Syncfusion
description: Add WebMCP to a Syncfusion Vue Data Grid step by step and let an AI assistant in Chrome sort and filter it.
platform: ej2-vue
control: WebMCP
documentation: ug
domainurl: ##DomainURL##
---

# Getting started in Vue WebMCP

This section explains how to add WebMCP to a Syncfusion® Vue Data Grid, so that an AI assistant in Chrome can read, sort and filter it.

## Prerequisites

Ensure the following are available on your machine:

* A Chromium-based browser, such as Chrome or Edge. Firefox and Safari do not support WebMCP yet.
* Vue 3.3 or later.
* Node.js 18 or later.
* A code editor, such as Visual Studio Code.
* A Google AI Studio API key, for the browser extension that acts as the AI assistant.

## Dependencies

The following packages are needed to use WebMCP with the Data Grid.

```text
|-- @syncfusion/ej2-vue-webmcp
|-- @syncfusion/ej2-vue-grids
|-- @syncfusion/ej2-material3-theme
```

## WebMCP setup

Before you try WebMCP locally, turn it on in Chrome and add an AI assistant.

1. Open `chrome://flags/`, turn on **WebMCP for testing**, and click **Relaunch**.
2. Add the [WebMCP - Model Context Tool Inspector](https://chromewebstore.google.com/detail/webmcp-model-context-tool/gbpdfapgefenggkahomfgkhfehlcenpd) extension from the Chrome Web Store.
3. Create an API key in [Google AI Studio](https://aistudio.google.com/app/apikey), open the extension, and paste the key.

The extension is now ready to use the tools of WebMCP-enabled Syncfusion® components.

## Integrating WebMCP

Follow these steps to add WebMCP to a Data Grid.

### Step 1: Create a Vue application

Create a Vue 3 application with [Vite](https://vitejs.dev/guide/). For other ways to set up a Vue project, see [Getting started with Vue](https://ej2.syncfusion.com/vue/documentation/getting-started/vue-3-vite).

{% tabs %}
{% highlight bash tabtitle="CMD" %}
npm create vite@latest my-app -- --template vue
cd my-app
npm install
{% endhighlight %}
{% endtabs %}

### Step 2: Install the packages

Install the Vue WebMCP package and the Vue Data Grid package. The WebMCP packages `@syncfusion/ej2-webmcp` and `@syncfusion/ej2-webmcp-core` are installed with them.

{% tabs %}
{% highlight bash tabtitle="npm" %}
npm install @syncfusion/ej2-vue-grids @syncfusion/ej2-vue-webmcp --save
{% endhighlight %}
{% endtabs %}

Then install the **Material 3** theme and add the Grid styles to the `<style>` section of **src/App.vue**. For other themes, see [Themes](https://ej2.syncfusion.com/vue/documentation/appearance/theme).

{% tabs %}
{% highlight bash tabtitle="npm" %}
npm install @syncfusion/ej2-material3-theme --save
{% endhighlight %}
{% endtabs %}

{% tabs %}
{% highlight css tabtitle="~/src/App.vue" %}
<style>
@import '../node_modules/@syncfusion/ej2-material3-theme/styles/grid/index.css';
</style>
{% endhighlight %}
{% endtabs %}

### Step 3: Register the Data Grid

Make the Data Grid tools available in two steps:

1. In **src/main.js**, call `WebMcp.Inject(GridWebMcp)` to load the Data Grid tools, and register the `v-webmcp` directive with `app.directive('webmcp', vWebmcp)`. Call `Inject` once for each component type.
2. In **src/App.vue**, add a Data Grid and set `v-webmcp` to the WebMCP options. The directive connects the Grid to WebMCP while the component is mounted, and removes it when the component is unmounted.

To register from script instead, use the `useWebMcp` composable: `const grid = ref(); useWebMcp(grid, webMcpOptions);` with `<ejs-grid ref="grid">`.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/webmcp/getting-started-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/webmcp/getting-started-cs1/app.vue %}
{% endhighlight %}
{% highlight js tabtitle="~/src/main.js" %}
{% include code-snippet/webmcp/getting-started-cs1/main.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/webmcp/getting-started-cs1" %}

The options in this sample mean:

| Option | Value in the sample | What it does |
|---|---|---|
| `name` | `'orders'` | The name the AI assistant sees. Tools appear as `orders_sortByColumn`, `orders_filterByColumn` and so on. |
| `context` | A function that returns `{ userId: 'u-101', roles: ['Reader'] }` | Tells WebMCP who the signed-in user is. In your app, return the real user. |
| `rolePermissions` | `Reader: ['grid.data.read', 'grid.view.update']` | Lets the `Reader` role read rows, and sort, filter and page. It cannot change data. |
| `fields` | Every column set to `'public'` | Lists the columns the AI assistant may see. |

> Each tool needs its Grid feature. This sample turns on `allowSorting`, `allowFiltering` and `allowPaging` and provides their modules. If a feature is off, its tool fails with a message that names the missing module.

### Step 4: Run the application

Run `npm run dev` and open the page in Chrome at the address it prints.

### Step 5: Test with the AI assistant

1. Open the Model Context Tool Inspector. It lists the Grid's tools, such as `orders_sortByColumn`.
2. Ask: **"Sort the orders by freight, highest first."** The Grid sorts the Freight column in descending order.
3. Ask: **"Show only orders shipped to London."** The Grid filters the Ship City column.
4. Ask: **"Change the freight of order 10248 to 40."** The assistant cannot, because the `Reader` role has no permission to change data.

To let users change data, see [Roles and permissions](./roles-and-permissions) and [Approvals](./approvals).

## Prepare for production

Before you publish the page, make sure that:

* WebMCP is turned on for your site through the **origin trial**. The `chrome://flags` setting is for testing only.
* The page is served over **HTTPS**.
* The page is served with the **`Origin-Agent-Cluster: ?1`** response header.

> **What is the `Origin-Agent-Cluster` header?** It is a response header that your web server sends with the page. The value `?1` asks the browser to keep your page separate from pages of other subdomains of the same site, such as `shop.example.com` and `blog.example.com`. WebMCP requires this separation, so that another page cannot use your page's tools. You set it once in your web server or hosting configuration; no code change in the page is needed. See [Set the Origin-Agent-Cluster header](#set-the-origin-agent-cluster-header).

If any of these is missing, `onTransportUnavailable` reports the reason. See [Page settings and logging](./page-settings-and-logging).

Then check the following list before release:

* Each role has only the permissions it needs.
* `onApprove` shows the user what will change.
* Every data field is listed in `fields`.
* Each component has a clear `name` that is unique on the page.
* `onTransportUnavailable` and `onAudit` send events to your log.
* A visible switch calls `WebMcp.disable()`, so users can disable the AI assistant.

### Set the Origin-Agent-Cluster header

Add the header in the server that serves your page. The following examples show common servers.

{% tabs %}
{% highlight js tabtitle="Node.js (Express)" %}
app.use(function (req, res, next) {
    res.setHeader('Origin-Agent-Cluster', '?1');
    next();
});
{% endhighlight %}
{% highlight xml tabtitle="IIS (web.config)" %}
<system.webServer>
    <httpProtocol>
        <customHeaders>
            <add name="Origin-Agent-Cluster" value="?1" />
        </customHeaders>
    </httpProtocol>
</system.webServer>
{% endhighlight %}
{% highlight bash tabtitle="nginx" %}
add_header Origin-Agent-Cluster "?1" always;
{% endhighlight %}
{% highlight bash tabtitle="Apache" %}
Header always set Origin-Agent-Cluster "?1"
{% endhighlight %}
{% endtabs %}

To check it, open the page in Chrome, press **F12**, select the page request on the **Network** tab, and look for `Origin-Agent-Cluster: ?1` under **Response Headers**.

## Best practices

* Expose only the tools your app needs. See [Turn tools on or off](./turn-tools-on-or-off).
* Give each role the fewest permissions it needs.
* Ask the user before any change. See [Approvals](./approvals).
* Hide or mask private columns, such as email addresses. See [Protect data fields](./protect-data-fields).
* Use a different `name` for each component on the same page.

## Troubleshooting

**The inspector lists no tools:** Check that **WebMCP for testing** is turned on in `chrome://flags/`, and that the page runs on `localhost` or HTTPS.

**Other tools appear, but no Grid tools:** Call `WebMcp.Inject(GridWebMcp)` before `register`.

**The assistant says permission denied:** Add the tool's permission to the user's role in `rolePermissions`.

More in [Troubleshooting](./troubleshooting).

## See also

* [Data Grid tools](./controls/data-grid)
* [Roles and permissions](./roles-and-permissions)
* [Approvals](./approvals)
* [Prompt examples](./prompt-examples)
