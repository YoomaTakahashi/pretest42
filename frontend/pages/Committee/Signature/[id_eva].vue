

<template>
    <v-app>
        <v-container>
            <v-row justify="center">
                <v-col cols="12" md="12">
                    <page-header title="ยืนยันการประเมิน" subtitle="ยืนยันการประเมินให้สำเร็จ" icon="mdi-file-document" color="#007fff"></page-header>

                    <v-card  rounded="xl" elevation="3">
                        <v-card-title>
                            <div class="ma-3 d-flex align-center">
                                <v-avatar icon="mdi-plus" color="#647687" class="mx-2"></v-avatar>
                                <div class="text-title-large font-weight-bold mx-2">ยืนยันการประเมิน</div>
                            </div>
                        </v-card-title>
                        <v-card-text>
                            <v-form v-if="!result.signature" class="mt-3" @submit.prevent="saveMember">
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <v-file-input label="เอกสาร" v-model="file" :error-messages="error.file" variant="outlined" rounded="lg" accept=".png , .jpg" hint="รองรับเฉพาะไฟล์ PNG หรือ JPG ขนาดไม่เกิน 10MB" persistent-hint></v-file-input>
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <center>
                                            <v-btn class="text-center ma-2" type="submit" color="primary" prepend-icon="mdi-content-save">บันทึก</v-btn>
                                            <v-btn class="text-center ma-2" @click="reset()" color="error" prepend-icon="mdi-close" variant="tonal">ยกเลิก</v-btn>
                                        </center>
                                    </v-col>
                                </v-row>
                            </v-form>
                            <v-card v-else rounded="xl" elevation="3" class="mt-3">
                                <div class="d-flex align-center ma-2">
                                    <v-icon icon="mdi-file-document" class="mx-2"></v-icon>
                                    <div class="text-title-large font-weight-bold">ลายเซ็นการประเมิน</div>
                                </div>
                                <!-- <v-text-field label="ค้นหา" v-model="search" prepend-inner-icon="mdi-magnify" variant="outlined" class="ma-2"></v-text-field> -->
                                <v-table hover>
                                    <thead>
                                        <tr>
                                            <th class="text-cener">ลำดับ</th>
                                            <th class="text-cener">ชื่อเอกสาร</th>
                                            <th class="text-cener">เอกสาร</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr >
                                            <td class="text-center">{{ 1 }}</td>
                                            <td class="text-center">{{ result.signature }}</td>
                                            <td class="text-center">
                                                <center>
                                                    <v-btn rounded="circle" size="small" icon="mdi-magnify" variant="tonal" color="info" class="ma-1" @click="view(result.signature)"></v-btn>
                                                    <v-btn rounded="circle" size="small" icon="mdi-delete" variant="tonal" color="error" class="ma-1" @click="del()"></v-btn>
                                                </center>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td class="text-center text-medium-emphasis text-body-medium" colspan="12" v-if="result.length === 0">ไม่พบข้อมูล</td>
                                        </tr>
                                    </tbody>
                                </v-table>
                            </v-card>
                        </v-card-text>
                    </v-card>
                </v-col>
            </v-row> 
        </v-container>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import { api, commit, eva, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'


const error = ref<Record<string,string>>({})
const file = ref<File | null>(null)
const name_doc = ref('')
const reset = ()=>{
    name_doc.value = ''
    file.value = null
}

const id_eva = useRoute().params.id_eva

function validate(){
    const maxSize=  10*1024*1024
    error.value = {}
    if(!file.value)error.value.file = 'กรุณาเลือกไฟล์เอกสาร'
    if(file.value?.size > maxSize)error.value.file = 'ไฟล์มีขนาดเกิน 10MB'
    return Object.keys(error.value).length === 0

}

const token = import.meta.client ? localStorage.getItem('token'):null

const saveMember = async()=>{
    if(!validate())return
    const formdata = new FormData
    formdata.append('file',file.value!)
    try {
        
        await axios.post(`${commit}/signature/save/${id_eva}`,formdata,{headers:{Authorization:`Bearer ${token}`}})
        alert('ดำเนินการสำเร็จ')
        await fetch()
        await reset()
    } catch (error) {
        console.error("Error save",error);
    }
}

const fetch = async()=>{
    try {

        const res = await axios.get(`${commit}/signature/show/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        result.value = res.data

    } catch (error) {
        console.error("Error get",error);
        
    }
}

const result = ref([])


const del = async()=>{
    if(!confirm("ต้องการลบข้อมูลชุดนี้ใช่หรือไม่"))return
    try {
        await axios.delete(`${commit}/signature/delete/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        await fetch()
        await reset()
    } catch (error) {
        console.error("Error delete",error);
        
    }
}




const view = (filename:string)=>{
    const url = new URL(`/uploads/signature/${filename}`,api).href
    window.open(url,'_blank')
}


onMounted(fetch)

</script>

<style scoped>

</style>