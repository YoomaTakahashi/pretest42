<template>
    <v-container>

        <PageHeader title="แบบประเมินตนเอง" subtitle="ใส่คะแนนประเมิน 1-4 และ แนบไฟล์ได้" icon="mdi-clipboard-edit" color="#7d0c14"></PageHeader>
        
        <v-form v-if="user.status_eva === 1" @submit.prevent="saveScore">
            <v-card elevation="5" rounded="xl" class="pa-5">
                <v-list-item :title="`${user.fname}-${user.lname}`" :subtitle="`รอบที่${user.round_sys} ปี ${user.year_sys}`" prepend-icon="mdi-account-circle"></v-list-item>
            </v-card>

            <v-card rounded="xl" elevation="4" v-for="(topic,t) in topics" :key="topic.id_topic">
                <v-card-title class="pa-4 bg-grey">{{ Number(t)+1 }}.{{ topic.name_topic }}</v-card-title>

                <v-card-text v-for="(indicate,i) in topic.indicates" :key="indicate.id_indicate" ></v-card-text>
            </v-card>
        </v-form>
    </v-container>
</template>

<script setup lang="ts">

</script>

<style scoped>

</style>