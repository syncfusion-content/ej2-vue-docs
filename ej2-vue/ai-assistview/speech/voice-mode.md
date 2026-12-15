---
layout: post
title: Voice Mode in Vue AI AssistView | Syncfusion®
description: Start a live voice conversation in the Vue AI AssistView with voiceSettings, the startVoiceMode and stopVoiceMode methods and voiceModeChange.
platform: ej2-vue
control: AI AssistView
documentation: ug
domainurl: ##DomainURL##
---

# Voice Mode in Vue AI AssistView

Voice mode is a live voice conversation. The assistant listens, sends what the user said when they pause, answers aloud, and then listens again. It uses speech recognition and speech synthesis, and is started from a voice button in the prompt input. For speech recognition and speech synthesis on their own, see [Speech to Text](speech-to-text.md) and [Text to Speech](text-to-speech.md).

## Enabling voice mode

The [voiceSettings](../api/ai-assistview#voicesettings) property configures voice mode. Its [enable](../api/ai-assistview/voiceSettings#enable) option shows the voice mode button in the prompt input. It is `false` by default.

{% tabs %}
{% highlight html tabtitle="Composition API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/speech/voice-mode/app-composition.vue %}
{% endhighlight %}
{% highlight html tabtitle="Options API (~/src/App.vue)" %}
{% include code-snippet/ai-assistview/speech/voice-mode/app.vue %}
{% endhighlight %}
{% endtabs %}

{% previewsample "page.domainurl/code-snippet/ai-assistview/speech/voice-mode" %}

## Speech settings

| Option | Default | Description |
|---|---|---|
| `language` | `''` | Language of recognition and speech, as a BCP 47 code. An empty value uses the browser language. |
| `speechRate` | `1` | Speech rate, from 0.1 to 10. |
| `speechPitch` | `1` | Speech pitch, from 0 to 2. |
| `voiceName` | `''` | Name of the `speechSynthesis` voice. An empty value uses the default voice of the language. |
| `silenceTimeout` | `1200` | Pause in milliseconds after which what the user said is sent. |
| `allowBargeIn` | `false` | Whether speaking while the assistant talks interrupts it. Use with headphones. |
| `adapter` | `null` | A custom speech adapter, for example for a realtime speech service. When it is `null`, the browser's Web Speech API is used. |

## Starting and stopping

The [startVoiceMode](../api/ai-assistview#startvoicemode) method starts a voice conversation, and the [stopVoiceMode](../api/ai-assistview#stopvoicemode) method ends it. Users can also start and stop it from the voice button.

## Tracking voice mode

The [voiceModeChange](../api/ai-assistview#voicemodechange) event fires when voice mode starts or ends. Its payload contains an `active` flag.

## Related topics

- [Speech to Text](speech-to-text.md) describes speech recognition in the prompt input.
- [Text to Speech](text-to-speech.md) describes reading responses aloud.
- [Methods](../methods.md) lists the other public methods of the AI AssistView.
