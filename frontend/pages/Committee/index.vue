

<template>
    <v-container>
            <v-row justify="center">
                <v-col cols="12" md="12">
                    <page-header title="รายชื่อผู้รับการประเมินผล" subtitle="ตรวจสอบรายชื่อผู้รับการประเมินและสามารถเช็คคะแนนได้" icon="mdi-magnify" color="#007fff"></page-header>
                    <v-card rounded="xl" elevation="3" class="mt-3">
                        <div class="d-flex align-center ma-2">
                            <v-icon icon="mdi-magnify" class="mx-2"></v-icon>
                            <div class="text-title-large font-weight-bold">รายชื่อผู้รับการประเมินผล</div>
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
                                    <th class="text-cener">สถานะการประเมิน</th>
                                    <th class="text-cener">ตรวจสอบ</th>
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
                                        <v-btn size="small" variant="tonal" :color="bg(items.status_eva)" :prepend-icon="icon(items.status_eva)" class="ma-1" @click="go(items.id_eva)">{{ items.status_eva === 1 ? 'รอการประเมินตนเอง':items.status_eva === 2 ? 'รอกรรมการประเมิน':'ประเมินสำเร็จ' }}</v-btn>
                                    </td>
                                    <td class="text-center">
                                        <center>
                                            <v-btn rounded="circle" size="small" icon="mdi-eye" variant="tonal" color="info" class="ma-1" @click="go(items.id_eva)"></v-btn>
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
</template>

<script setup lang="ts">
import axios from 'axios'
import { api, commit, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'


const token = import.meta.client ? localStorage.getItem('token'):null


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
const fetch = async()=>{
    try {

        const res = await axios.get(`${commit}/show`,{headers:{Authorization:`Bearer ${token}`}})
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

const go = (id_eva:number)=>{
    return navigateTo({path:`/Committee/Score_member/${id_eva}`})
}


onMounted(fetch)

</script>

<style scoped>

</style>