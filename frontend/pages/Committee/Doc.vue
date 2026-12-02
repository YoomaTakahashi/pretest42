

<template>
    <v-app>
        <v-container>
            <v-row justify="center">
                <v-col cols="12" md="12">
                    <page-header title="คู่มือการประเมิน" subtitle="เอกสารหรือคู่มือการประเมิน" icon="mdi-file-document" color="#007fff"></page-header>
                    <v-card rounded="xl" elevation="3" class="mt-3">
                        <div class="d-flex align-center ma-2">
                            <v-icon icon="mdi-file-document" class="mx-2"></v-icon>
                            <div class="text-title-large font-weight-bold">เอกสารหรือคู่มือการประเมิน</div>
                        </div>
                        <!-- <v-text-field label="ค้นหา" v-model="search" prepend-inner-icon="mdi-magnify" variant="outlined" class="ma-2"></v-text-field> -->
                        <v-table hover>
                            <thead>
                                <tr>
                                    <th class="text-cener">ลำดับ</th>
                                    <th class="text-cener">ชื่อเอกสาร</th>
                                    <th class="text-cener">วันที่ออกเอกสาร</th>
                                    <th class="text-cener">เอกสาร</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(items,index) in result" :key="items.id_doc">
                                    <td class="text-center">{{ index+1 }}</td>
                                    <td class="text-center">{{ items.name_doc }}</td>
                                    <td class="text-center">{{ formatDate(items.day_doc) }}</td>
                                    <td class="text-center">
                                        <v-btn rounded="circle" size="small" icon="mdi-magnify" variant="tonal" color="info" class="ma-1" @click="view(items.file)"></v-btn>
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







const token = import.meta.client ? localStorage.getItem('token'):null



const fetch = async()=>{
    try {

        const res = await axios.get(`${api}/docnoe/show`,{headers:{Authorization:`Bearer ${token}`}})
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

const view = (filename:string)=>{
    const url = new URL(`/uploads/document/${filename}`,api).href
    window.open(url,'_blank')
}


onMounted(fetch)

</script>

<style scoped>

</style>