import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
import PrimeVue from 'primevue/config'

// Importation des styles
import 'primevue/resources/themes/aura-light-green/theme.css'
import 'primevue/resources/primevue.min.css'
// import 'primeicons/primeicons.css'

// Importation des composants
import Button from 'primevue/button'
import InputText from 'primevue/inputtext'
import Dialog from 'primevue/dialog';

const app = createApp(App)

// Configuration de PrimeVue
app.use(PrimeVue)

// Enregistrement global des composants
app.component('Button', Button)
app.component('InputText', InputText)
app.component('Dialog', Dialog)

app.mount('#app')