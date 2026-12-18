<template>
  <ejs-formrenderer :schema="schema"></ejs-formrenderer>
</template>

<script>
import {
  FormRendererComponent,
  FormRendererPlugin
} from "@syncfusion/ej2-vue-form-renderer";

export default {
  name: "App",
  provide: {
    FormRendererPlugin: [FormRendererPlugin]
  },
  components: {
    "ejs-formrenderer": FormRendererComponent
  },
  data() {
    return {
      schema: {
        version: "0.1.0",
        properties: {
          email: {
            id: "email",
            name: "email",
            label: "Email address",
            type: "string",
            widget: "textbox",
            required: true
          },
          password: {
            id: "password",
            name: "password",
            label: "Password",
            type: "string",
            widget: "textbox",
            textboxType: "password",
            required: true
          },
          firstName: {
            id: "firstName",
            name: "firstName",
            label: "First name",
            type: "string",
            widget: "textbox",
            required: true
          },
          phone: {
            id: "phone",
            name: "phone",
            label: "Phone number",
            type: "string",
            widget: "inputMask",
            mask: "(000) 000-0000"
          }
        },
        layout: [
          {
            type: "page",
            id: "account-page",
            name: "account",
            label: "Account",
            pageTitle: "Create your account",
            pageSubtitle: "Enter your login details",
            nextButtonText: "Continue",
            nextButtonStyle: "primary",
            children: [
              { type: "field", propertyId: "email" },
              { type: "field", propertyId: "password" }
            ]
          },
          {
            type: "page",
            id: "contact-page",
            name: "contact",
            label: "Contact",
            pageTitle: "Contact information",
            pageSubtitle: "Tell us how we can reach you",
            previousButtonText: "Back",
            previousButtonStyle: "flat",
            children: [
              { type: "field", propertyId: "firstName" },
              { type: "field", propertyId: "phone" }
            ]
          }
        ],
        settings: {
          name: "Registration Form",
          formType: "wizard",
          showProgressbar: true,
          progressbarPosition: "Top",
          showThankYouPage: true,
          thankYouPageContent: '<h2 style="text-align: center;">Thank you for registering</h2>',
          showRestartButton: true,
          restartButton: [
            {
              label: "Start again",
              style: "primary"
            }
          ]
        }
      }
    };
  }
};
</script>
