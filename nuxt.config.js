import { defineNuxtConfig } from "nuxt/config"

export default defineNuxtConfig({
  ssr: false,
  target: "static",

  modules: ["@bootstrap-vue-next/nuxt"],

    css: [
    "bootstrap/dist/css/bootstrap.min.css",
  ],
})
