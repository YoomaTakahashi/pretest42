<template>
    <v-container style="max-width: 560px !important;">

        <PageHeader title="เปลี่ยนรหัสผ่านครั้งแรก" subtitle="เปลี่ยนรหัสผ่านเพื่อความปลอดภัยของท่าน" icon="mdi-lock-reset" color="#7d0c14"></PageHeader>

        <v-form @submit.prevent="saveMember">
            <v-card elevation="5" rounded="xl" class="pa-6">
                <v-text-field label="รหัสผ่าน" v-model="form.oldPw" :error-messages="error.oldPw" variant="outlined" rounded="lg" prepend-inner-icon="mdi-lock-outline" :append-inner-icon="show ? 'mdi-eye':'mdi-eye-off'" :type="show ? 'text':'password'" @click:prepend-inner="show = !show"></v-text-field>
                <v-text-field label="รหัสผ่าน" v-model="form.newPw" :error-messages="error.newPw" variant="outlined" rounded="lg" prepend-inner-icon="mdi-lock" :append-inner-icon="show2 ? 'mdi-eye':'mdi-eye-off'" :type="show2 ? 'text':'password'" @click:prepend-inner="show2 = !show2"></v-text-field>
                <v-text-field label="รหัสผ่าน" v-model="confirm" :error-messages="error.confirm" variant="outlined" rounded="lg" prepend-inner-icon="mdi-lock-check" :append-inner-icon="show3 ? 'mdi-eye':'mdi-eye-off'" :type="show3 ? 'text':'password'" @click:prepend-inner="show3 = !show3"></v-text-field>
                <v-btn color="#7d0c14" block prepend-icon="mdi-content-save">เปลี่ยนรหัสผ่าน</v-btn>
            </v-card>
        </v-form>
    </v-container>
</template>

<script setup lang="ts">
import axios from 'axios';
import { api } from '~/API/base';

definePageMeta({layout:false})

const error = ref<Record<string,string>>({})
const show = ref(false)
const show2 = ref(false)
const show3 = ref(false)
const confirm = ref('')

const form = ref({
    oldPw:'',
    newPw:''
})

function validate(){
    error.value = {}
    
}
</script>

<style scoped>

</style>