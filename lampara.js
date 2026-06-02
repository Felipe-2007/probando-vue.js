const app = Vue.createApp({
    data() {
      return {
        lightOn: false
      }
    },
    mounted() {
      document.body.classList.remove("dark")
    },
    watch: {
      lightOn(valor) {
        if(valor){
          document.body.classList.add("dark")
        } else {
          document.body.classList.remove("dark")
        }
      }
    }
  })
  app.mount('#app')