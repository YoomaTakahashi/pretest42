<template>
    <v-container>
        <PageHeader title="หน้าหลักผู้รับการประเมินผล" subtitle="แสดงข้อมูลเชิงสิถิติ" icon="mdi-view-dashboard" color="#7d0c14"></PageHeader>

        <v-row>
            <v-col cols="12" md="4" v-for="(b,i) in box" :key="b.title">
                <v-card :color="cards[i].color" elevation="4" rounded="xl" variant="tonal" class="pa-4">
                    <div class="d-flex align-center">
                        <v-avatar :color="cards[i].color" size="56" class="me-4">
                            <v-icon :icon="cards[i].icon" color="white" size="28"></v-icon>
                        </v-avatar>
                        <div>
                            <div class="text-body-medium">{{ b.title }}</div>
                            <div class="text-headline-large font-weight-bold">{{ b.detail }}</div>
                        </div>
                    </div>
                </v-card>
            </v-col>
        </v-row>

        <v-card rounded="xl" elevation="2" class="mt-6">
            <v-card-title class="pa-4">
                <v-icon icon="mdi-calendar-check" color="error" class="me-2"></v-icon>
                รอบการประเมิน
            </v-card-title>
            <v-table hover>
                <thead>
                    <tr>
                        <th class="text-center">ลำดับ</th>
                        <th class="text-center">ชื่อ-นามสกุล</th>
                        <th class="text-center">รอบการประเมิน</th>
                        <th class="text-center">สถานะการประเมิน</th>
                        <th class="text-center">ปีการประเมิน</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="items in result" :key="result.id_sys">
                        <td class="text-center">{{ 1 }}</td>
                        <td class="text-center">{{ items.fname }} - {{ items.lname }}</td>
                        <td class="text-center">{{ items.round_sys }}</td>
                        <td class="text-center">
                            <v-btn size="small" variant="tonal" :color="bg(items.status_eva)" :prepend-icon="icon(items.status_eva)" class="ma-1" @click="go(items.id_eva)">{{ items.status_eva === 1 ? 'รอการประเมินตนเอง':items.status_eva === 2 ? 'รอกรรมการประเมิน':'ประเมินสำเร็จ' }}</v-btn>
                        </td>
                        <td class="text-center">{{ items.year_sys }}</td>
                    </tr>
                    <tr v-if="result.length ===0">
                        <td colspan="12" class="text-center">ยังไม่มีรอบการประเมิน</td>
                    </tr>
                </tbody>
            </v-table>
        </v-card>
    </v-container>
</template>

<script setup lang="ts">
import axios from 'axios';
import { api,eva } from '~/API/base';

const cards = [
    {color:'blue' , icon:'mdi-file-document-multiple'},
    {color:'success' , icon:'mdi-check-circle'},
    {color:'error' , icon:'mdi-clock-alert'},
]

const box = ref([])
const result = ref([])

const fetch = async()=>{
    const token = localStorage.getItem('token')
    try {
        const res = await axios.get(`${api}/dash/eva`,{headers:{Authorization:`Bearer ${token}`}})
        box.value = res.data.box
        const res2 = await axios.get(`${eva}/table`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res2.data
    } catch (error) {
        console.error('Error get',error)
    }
}

onMounted(fetch)

const bg = (status:any)=>{
    if(status === 1)return 'error'
    if(status === 2)return 'warning'
    if(status === 3)return 'success'
}

const icon = (status:any)=>{
    if(status === 1)return 'mdi-close'
    if(status === 2)return 'mdi-clock-alert'
    if(status === 3)return 'mdi-check-circle'
}
</script>

<style scoped>

</style>