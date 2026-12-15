---
layout: post
title: Chain of Thoughts in Vue AI AssistView | Syncfusion®
description: Show the model's reasoning above each answer in the Vue AI AssistView with the showReasoning property and the reasoning details of each response.
platform: ej2-vue
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Chain of Thoughts in Vue AI AssistView

Reasoning models think through a question before they answer. The AI AssistView can show a summary of that reasoning above the answer, so users can follow how the answer was reached.

## Showing reasoning

The [showReasoning](../api/ai-assistview#showreasoning) property specifies whether the model's reasoning summary is shown above the answer. It is `true` by default.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/chain-of-thoughts/reasoning/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/chain-of-thoughts/reasoning/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/chain-of-thoughts/reasoning" %}

## Providing reasoning

Each response can carry its reasoning in the `reasoning` field, which holds the reasoning summary as Markdown. The `reasoningDurationMs` field holds how long the model reasoned, in milliseconds. When `reasoningDurationMs` is not set, the reasoning reads "Thought".

The [reasoningEffort](../api/ai-assistview#reasoningeffort) property sets how much effort reasoning models spend: `minimal`, `low`, `medium` or `high`.

## Showing tool calls

Tool calls, such as web search or function calls, are shown as cards in the response when the [showToolCalls](../api/ai-assistview#showtoolcalls) property is `true`, which is the default. Use it together with `showReasoning` to show both the reasoning and the actions that led to the answer.

## Related topics

- [Assist View](assist-view.md) describes the other response settings.
- [Agent and Model Settings](agent-and-model-settings.md) describes the model capability settings.
- [Response Metrics](telemetry.md) describes the duration and token usage shown under each response.
