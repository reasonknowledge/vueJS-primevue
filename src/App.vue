<template>

  <Button label="Afficher la boîte de dialogue" @click="visible = true" class="mt-4" />

  <Dialog v-model:visible="visible" modal header="Modifier le Profil" :style="{ width: '25rem' }">
    <span class="p-text-secondary block mb-5">Mettez à jour vos informations.</span>

    <div class="flex align-items-center gap-3 mb-3">
      <label for="username" class="font-semibold w-6rem">Nom d'utilisateur</label>
      <InputText id="username" class="flex-auto" autocomplete="off" />
    </div>

    <div class="flex align-items-center gap-3 mb-5">
      <label for="email" class="font-semibold w-6rem">Email</label>
      <InputText id="email" class="flex-auto" autocomplete="off" />
    </div>

    <div class="flex justify-content-end gap-2">
      <Button type="button" label="Annuler" severity="secondary" @click="visible = false"></Button>
      <Button type="button" label="Enregistrer" @click="visible = false"></Button>
    </div>
  </Dialog>
</template>

<script lang="ts" setup>
import { ref } from 'vue'; 

import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Dialog from 'primevue/dialog';


const visible = ref(false);
</script>

<style scoped>

</style>