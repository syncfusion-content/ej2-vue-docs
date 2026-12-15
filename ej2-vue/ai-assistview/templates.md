---
layout: post
title: Templates in Vue AI AssistView | Syncfusion®
description: Customize the Vue AI AssistView banner, prompt items, response items, suggestions, and footer using dedicated template properties.
platform: ej2-vue
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Templates in Vue AI AssistView

The AI AssistView component offers several template options to customize the banner, prompt items, response items, suggestions, and footer.

## Banner template

The [bannerTemplate](../api/ai-assistview#bannertemplate) property allows for the display of custom content, such as a welcome note or introductory instructions, at the top of the AI AssistView's conversation area.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/templates/banner/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/templates/banner/app.vue %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "page.domainurl/code-snippet/ai-assistview/templates/banner" %}

## Prompt item template

To customize the appearance of prompt items, use the [promptItemTemplate](../api/ai-assistview#promptitemtemplate) with an `ng-template` directive. The template's context provides:
- `message`: The prompt message model
- `prompt`: The text content of the user's message


{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/templates/promptItem/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/templates/promptItem/app.vue %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "page.domainurl/code-snippet/ai-assistview/templates/promptItem" %}

## Response item template

The [responseItemTemplate](../api/ai-assistview#responseitemtemplate) can be utilized with an `ng-template` directive to modify the layout of response items. The available context includes :
- `message`: The response message model
- `response`: The text content of the AI's response
- `running`: `true` while the response is still being generated

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/templates/responseItem/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/templates/responseItem/app.vue %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "page.domainurl/code-snippet/ai-assistview/templates/responseItem" %}

## Response animation template

The [responseAnimationTemplate](../api/ai-assistview#responseanimationtemplate) property allows a custom loading indicator or animation to be shown while the AI AssistView is generating a response. The animation template is shown in place of the response and removed once the response is added.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/templates/responseAnimation/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/templates/responseAnimation/app.vue %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "page.domainurl/code-snippet/ai-assistview/templates/responseAnimation" %}

## Prompt suggestion item template

For customizing the prompt suggestion items, the [promptSuggestionItemTemplate](../api/ai-assistview#promptsuggestionitemtemplate) can be implemented using an `ng-template` directive. The context for this template includes :
- `index`: The position of this suggestion in the suggestions list
- `promptSuggestion`: The suggestion text (the `label` of an object item, or the string item)

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/templates/promptSuggestionItem/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/templates/promptSuggestionItem/app.vue %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "page.domainurl/code-snippet/ai-assistview/templates/promptSuggestionItem" %}

## Footer template

The [footerTemplate](../api/ai-assistview#footertemplate) property offers a way to replace the default footer and manage prompt request actions. This enables the creation of unique footers that can include custom functionalities, such as a character counter or a button to clear the conversation.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/templates/footer/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/templates/footer/app.vue %}
{% endhighlight %}
{% endtabs %}
  
{% previewsample "page.domainurl/code-snippet/ai-assistview/templates/footer" %}
