---
layout: post
title: Scheduler in Vue WebMCP | Syncfusion
description: Let AI agents use the Syncfusion Vue Scheduler through WebMCP, with setup, permissions, and every tool with whether it requires approval.
platform: ej2-vue
control: WebMCP
documentation: ug
domainurl: ##DomainURL##
---

# Scheduler in Vue WebMCP

WebMCP enables an AI assistant in the browser to work with the Syncfusion® Vue Scheduler through natural-language prompts. The assistant uses the Scheduler's own API through built-in tools, and can use only the tools that the user's role allows.

Once connected, a user can ask the AI assistant to change the view, move between dates, or create, update and delete events.

## Step 1: Register the Scheduler

Add the Scheduler to the page. Then load its tools with `ScheduleWebMcp` and connect it with the `v-webmcp` directive.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/webmcp/scheduler-cs1/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/webmcp/scheduler-cs1/app.vue %}
{% endhighlight %}
{% highlight js tabtitle="~/src/main.js" %}
{% include code-snippet/webmcp/scheduler-cs1/main.js %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/webmcp/scheduler-cs1" %}

> The preview shows the Scheduler. An AI assistant can use its tools only in a browser with WebMCP turned on; see [Getting started](../getting-started).

The options in this sample mean:

| Option | What it does |
|---|---|
| `name` | The name the AI assistant sees. Its tools appear with this name as a prefix. |
| `context` | Returns the signed-in user and their roles. Here the user has the `Reader` role. |
| `rolePermissions` | Lists what each role may do. `Reader` can read and change the view; `Editor` can use every tool. See [Permissions](#permissions). |
| `onApprove` | Asks the user to approve before a change or export runs. The tool runs only when it returns `true`. See [Approvals](../approvals). |

## Tools

The Scheduler provides the following tools. **Enabled by default** shows whether the tool is available without extra configuration.

### View tools

These tools change what the user sees. They do not change data and do not ask the user.

| Tool | What it does | Enabled by default |
|---|---|---|
| `changeView` | Changes the current Schedule view to one of its available views. | Yes |
| `navigateDate` | Navigates the Schedule to a date within its minDate and maxDate. | Yes |

### Data editing tools

These tools change the Scheduler's data. Tools marked **Yes** under **Requires approval** run only after the user approves.

| Tool | What it does | Enabled by default | Requires approval |
|---|---|---|---|
| `createEvent` | Creates a Schedule event. | Yes | Yes |
| `updateEvent` | Updates the one Schedule event that matches eventObj with the values in changes. | Yes | Yes |
| `deleteEvent` | Deletes the one Schedule event that matches eventObj. | Yes | Yes |

## Permissions

Each tool needs a permission, and you give permissions to roles in `rolePermissions`. The following table lists the Scheduler permissions.

| Permission | What it allows | Tools |
|---|---|---|
| `schedule.events.create` | Add events. | `createEvent` |
| `schedule.events.delete` | Delete events. | `deleteEvent` |
| `schedule.events.update` | Change the events. | `updateEvent` |
| `schedule.view.update` | Change the view. | `changeView`, `navigateDate` |

For a read-only user, give only the `read` permissions and the permissions that change the view. See [Roles and permissions](../roles-and-permissions).

## Test with the AI assistant

Ask the AI assistant in natural language. For example, it can use these tools:

* `changeView`: Changes the current Schedule view to one of its available views.
* `createEvent`: Creates a Schedule event.

More in [Prompt examples](../prompt-examples).

## Best practices

* Expose only the tools your app needs with `enabledTools`.
* Give permissions that change or export data only to roles that need them.
* Always pass `onApprove`, so that every change is confirmed by the user.

## Troubleshooting

**No Scheduler tools appear:** Inject `ScheduleWebMcp` before `register`; otherwise `register` returns `undefined`.

**A tool says a module is not injected or a feature is off:** Turn on that Scheduler feature and inject its module.

**A tool is refused with a permission error:** Add the tool's permission to the user's role.

**A change tool is missing:** Pass `onApprove`.

## See also

* [Gantt Chart](./gantt-chart)
* [Kanban](./kanban)
* [Approvals](../approvals)
* [Protect data fields](../protect-data-fields)
