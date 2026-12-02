

<template>
    <v-app>
        <v-container>
            <v-row justify="center">
                <v-col cols="12" md="12">
                    <page-header title="สถานะการประเมินของกรรมการประเมิน" subtitle="ตรวจสอบสถานะการประเมินของกรรมการประเมิน" icon="mdi-progress-check"></page-header>

                    <v-card rounded="xl" elevation="3" class="pa-4">
                        <v-list bg-color="transparent">
                            <v-list-item :title="`ผู้รับการประเมิน: ${header.fname} ${header.lname}`" :subtitle="`รอบการประเมินที่: ${header.round_sys} / ปี: ${header.year_sys}`" prepend-icon="mdi-account-school" class="px-0"></v-list-item>
                        </v-list>
                    </v-card>

                    <v-card rounded="xl" elevation="3" class="mt-3">
                        <div class="d-flex align-center ma-2">
                            <v-icon icon="mdi-account-star" class="mx-2"></v-icon>
                            <div class="text-title-large font-weight-bold">กรรมการประเมิน</div>
                        </div>
                        <v-table hover>
                            <thead>
                                <tr>
                                    <th class="text-center">ลำดับ</th>
                                    <th class="text-center">กรรมการประเมิน</th>
                                    <th class="text-center">ตำแหน่ง</th>
                                    <th class="text-center">สถานะการประเมิน</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(items,index) in result" :key="items.id_commit">
                                    <td class="text-center">{{ index+1 }}</td>
                                    <td class="text-center">{{ items.fname }} {{ items.lname }}</td>
                                    <td class="text-center">{{items.level_commit}}</td>
                                    <td class="text-center">
                                        <v-btn size="small" variant="tonal" :color="bg(items.status_commit)" :prepend-icon="icon(items.status_commit)" class="ma-1" @click="go(items.id_commit)">{{ items.status_commit === 'y' ? 'ประเมินสำเร็จ':'รอการประเมิน' }}</v-btn>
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
import { api, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'


const error = ref<Record<string,string>>({})
const pic_user = ref<File | null>(null)
const search = ref('')
const result = ref([])
const header = ref([])

const id_eva = useRoute().params.id_eva
const token = import.meta.client ? localStorage.getItem('token'):null


const fetch = async()=>{
    try {

        const res = await axios.get(`${staff}/status/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res.data
        const res2 = await axios.get(`${staff}/commit/header/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        header.value = res2.data
        
    } catch (error) {
        console.error("Error get",error);
        
    }
}



const formatDate = (dateStr:string)=>{
    if(!dateStr)return '-'
    const date = new Date(dateStr)
    return date.toLocaleDateString('th-TH')
}

const go = (id_eva)=>{
    navigateTo({path:`/Staff/status2-${id_eva}`})
}

const bg = (status)=>{
    if(status === 'n')return 'error'
    if(status === 'y')return 'success'
}

const icon = (status)=>{
    if(status === 'n')return 'mdi-close'
    if(status === 'y')return 'mdi-check-circle'
}

onMounted(fetch)

</script>

<style scoped>

</style>