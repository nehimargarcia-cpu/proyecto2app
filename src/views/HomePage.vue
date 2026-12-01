<template>
  <ion-page>
    <ion-header :translucent="true">
      <ion-toolbar>
        <ion-title>Sistema</ion-title>
      </ion-toolbar>
    </ion-header>

    <ion-content :fullscreen="true">
       <div class="dashboard" >
          <menu-card v-for="value in menuItems"
          :key="value.nombre"
           :item="value"/>       
       </div>
    </ion-content>
  </ion-page>
</template>

<script setup lang="ts">
import { IonContent, IonHeader, IonPage, IonTitle, IonToolbar, IonIcon } from '@ionic/vue';
import {ref} from 'vue';
import MenuCard from '@/components/MenuCard.vue';
import  {menuItems} from '@/data/menu';
const numero = ref(1);
</script>

<style scoped>

.dashboard {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  
}
</style>