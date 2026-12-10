import VueEmail from '@colspan/vue-email-components'

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(VueEmail)
})
