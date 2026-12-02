

<template>
    <v-app>
        <v-container>
            <v-row justify="center">
                <v-col cols="12" md="12">
                    <page-header title="ตรวจสอบผลและยืนยัน" subtitle="ตรวจสอบคะแนนประเมินแบะยืนยันการประเมิน" icon="mdi-draw" color="#007fff"></page-header>
                    <v-card rounded="xl" elevation="3" class="mt-3">
                        <div class="d-flex align-center ma-2">
                            <v-icon icon="mdi-magnify" class="mx-2"></v-icon>
                            <div class="text-title-large font-weight-bold">ตรวจสอบผลและยืนยัน</div>
                        </div>
                        <!-- <v-text-field label="ค้นหา" v-model="search" prepend-inner-icon="mdi-magnify" variant="outlined" class="ma-2"></v-text-field> -->
                        <v-table hover>
                            <thead>
                                <tr>
                                    <th class="text-cener">ลำดับ</th>
                                    <th class="text-cener">ชื่อ</th>
                                    <th class="text-cener">นามสกุล</th>
                                    <th class="text-cener">วันที่ออกแบบประเมิน</th>
                                    <th class="text-cener">รอบการประเมิน</th>
                                    <th class="text-cener">ตรวจสอบ</th>
                                    <th class="text-cener">ยืนยันผล</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(items,index) in result" :key="items.id_eva">
                                    <td class="text-center">{{ index+1 }}</td>
                                    <td class="text-center">{{ items.fname }}</td>
                                    <td class="text-center">{{ items.lname }}</td>
                                    <td class="text-center">{{ formatDate(items.day_eva) }}</td>
                                    <td class="text-center">
                                        รอบที่ : {{ items.round_sys }} ปี {{ items.year_sys }}
                                    </td>
                                    <td class="text-center">
                                        <center>
                                            <v-btn rounded="circle" size="small" icon="mdi-eye" variant="tonal" color="info" class="ma-1" @click="check(items.id_eva)"></v-btn>
                                        </center>
                                    </td>
                                    <td class="text-center">
                                        <center>
                                            <v-btn v-if="!items.signature" rounded="circle" size="small" icon="mdi-draw" variant="tonal" color="info" class="ma-1" @click="go(items.id_eva)"></v-btn>
                                            <v-btn v-else rounded="circle" size="small" icon="mdi-eye" variant="tonal" color="green" class="ma-1" @click="go(items.id_eva)"></v-btn>
                                        </center>
                                    </td>
                                </tr>
                                <tr>
                                    <td class="text-center text-medium-emphasis text-body-medium" colspan="12" v-if="result.length === 0">ไม่พบข้อมูล</td>
                                </tr>
                            </tbody>
                        </v-table>
                    </v-card>
                </v-col>
            </v-row> 
        </v-container>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import { api, commit, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'


const token = import.meta.client ? localStorage.getItem('token'):null



const fetch = async()=>{
    try {

        const res = await axios.get(`${commit}/check`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res.data

    } catch (error) {
        console.error("Error get",error);
        
    }
}

const result = ref([])





const formatDate = (dateStr:string)=>{
    if(!dateStr)return '-'
    const date = new Date(dateStr)
    return date.toLocaleDateString('th-TH')
}

const check = (id_eva:number)=>{
    return navigateTo({path:`/Committee/Score_commit/${id_eva}`})
}
const go = (id_eva:number)=>{
    return navigateTo({path:`/Committee/Signature/${id_eva}`})
}


onMounted(fetch)

</script>

<style scoped>

</style>