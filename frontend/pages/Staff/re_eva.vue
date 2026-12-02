<template>
    <v-app>
        <v-container class="print-full">
            <v-row justify="center">
                <v-col cols="12" md="12">
                    <page-header title="รายงานผลผู้รับการประเมิน" subtitle="รายงานผลรายชื่อผู้รับการประเมิน" icon="mdi-account-school"></page-header>

                    
                    <v-card rounded="xl" elevation="3" class="mt-3">
                        <div class="d-flex align-center ma-2">
                            <v-icon icon="mdi-account-school" class="mx-2"></v-icon>
                            <div class="text-title-large font-weight-bold">ผู้รับการประเมินผล</div>
                        </div>
                        <v-table hover>
                            <thead>
                                <tr>
                                    <th class="text-center">ลำดับ</th>
                                    <th class="text-center">ชื่อ-สกุล</th>
                                    <th class="text-center">อีเมล</th>
                                    <th class="text-center">ชื่อผู้ใช้งาน</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(items,index) in result" :key="items.id_member">
                                    <td class="text-center">{{ index+1 }}</td>
                                    <td class="text-center">{{ items.fname }} {{ items.lname }}</td>
                                    <td class="text-center">{{ items.email }}</td>
                                    <td class="text-center">{{ items.username }}</td>
                                </tr>
                                <tr>
                                    <td class="text-center text-medium-emphasis text-body-medium" colspan="12" v-if="result.length === 0">ไม่พบข้อมูล</td>
                                </tr>
                            </tbody>
                        </v-table>
                    </v-card>
                    <v-row>
                        <v-col cols="12" md="12">
                            <div class="d-flex align-center mt-3 justify-center no-p">
                                <v-btn class="text-center ma-2 " color="warning" variant="tonal" prepend-icon="mdi-printer" @click="print()">พิมพ์</v-btn>
                                <v-btn class="text-center ma-2" color="#647687" prepend-icon="mdi-arrow-left" variant="outlined" to="/Staff/report">ย้อนกลับ</v-btn>
                            </div>
                        </v-col>
                    </v-row>
                </v-col>
            </v-row> 
        </v-container>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import { api, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'



const result = ref([])
const token = import.meta.client ? localStorage.getItem('token'):null

const fetch = async()=>{
    try {
        
        const res = await axios.get(`${staff}/member/showE`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res.data
        
    } catch (error) {
        console.error("Error get",error);
        
    }
}

const print = ()=>{
    window.print()
}

onMounted(fetch)

</script>

<style>

@media print{
    .v-main:has(.print-full){
        padding: 0 !important;
    }

    .v-main:has(.print-full) > .v-container{
        padding: 0 !important;
    }

    .print-full{
        max-width: none !important;
        padding: 0 !important;
    }

    .print-full .v-card{
        box-shadow: none;
        border-radius: 0 !important;
        width: 100% !important;
    }

    .print-full .v-table{
        width: 100% !important;
    }
}

</style>

<style scoped>
@media print {
    .v-app-bar,.v-btn,.no-p{
        display: none !important;
        margin: 0 !important;
        margin-top: 0 !important;
        padding: 0 !important;
        width: 100% !important;
    }
}
</style>