

<template>
    <v-app>
        <v-container>
            <v-row justify="center">
                <v-col cols="12" md="12">
                    <page-header title="เอกสารหรือคู่มือการประเมิน" subtitle="เอกสารหรือคู่มือการประเมิน" icon="mdi-file-document"></page-header>

                    <v-card rounded="xl" elevation="3">
                        <v-card-title>
                            <div class="ma-3 d-flex align-center">
                                <v-avatar icon="mdi-plus" color="#647687" class="mx-2"></v-avatar>
                                <div class="text-title-large font-weight-bold mx-2">เพิ่มเอกสารหรือคู่มือการประเมิน</div>
                            </div>
                        </v-card-title>
                        <v-card-text>
                            <v-form class="mt-3" @submit.prevent="saveMember">
                                <v-row>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="ชื่อเอกสาร" v-model="name_topic" :error-messages="error.name_topic" variant="outlined" rounded="lg"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-file-input label="เอกสาร" v-model="file" :error-messages="error.file" variant="outlined" rounded="lg" accept=".pdf , .docx" hint="รองรับเฉพาะไฟล์ PDF หรือ DOCX ขนาดไม่เกิน 10MB" persistent-hint></v-file-input>
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <v-btn class="text-center ma-2" type="submit" color="primary" prepend-icon="mdi-content-save">บันทึก</v-btn>
                                        <v-btn class="text-center ma-2" @click="reset()" color="error" prepend-icon="mdi-close" variant="tonal">ยกเลิก</v-btn>
                                    </v-col>
                                </v-row>
                            </v-form>
                        </v-card-text>
                    </v-card>
                    <v-card rounded="xl" elevation="3" class="mt-3">
                        <div class="d-flex align-center ma-2">
                            <v-icon icon="mdi-file-document" class="mx-2"></v-icon>
                            <div class="text-title-large font-weight-bold">เอกสารหรือคู่มือการประเมิน</div>
                        </div>
                        <v-text-field label="ค้นหา" v-model="search" prepend-inner-icon="mdi-magnify" variant="outlined" class="ma-2"></v-text-field>
                        <v-table hover>
                            <thead>
                                <tr>
                                    <th class="text-cener">ลำดับ</th>
                                    <th class="text-cener">ชื่อเอกสาร</th>
                                    <th class="text-cener">วันที่ออกเอกสาร</th>
                                    <th class="text-cener">เอกสาร</th>
                                    <th class="text-cener">จัดการ</th>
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
                                    <td class="text-center">
                                        <center>
                                            <v-btn rounded="circle" size="small" icon="mdi-delete" variant="tonal" color="error" class="ma-1" @click="del(items.id_eva)"></v-btn>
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
import { api, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'


const error = ref<Record<string,string>>({})
const file = ref<File | null>(null)
const search = ref('')
const name_doc = ref('')
const dataResult = ref([])
const reset = ()=>{
    name_doc.value = ''
    file.value = null
}


function validate(){
    const maxSize=  10*1024*1024
    error.value = {}
    if(id_member)error.value.id_member = 'กรุณาเลือกผู้รับการประเมิน'
    if(id_sys)error.value.id_sys = 'กรุณาเลือกรอบการประเมิน'
    if(day_eva)error.value.day_eva = 'กรุณากรอกวันที่ออกแบบประเมิน'
    return Object.keys(error.value).length === 0

}

const token = import.meta.client ? localStorage.getItem('token'):null

const saveMember = async()=>{
    if(!validate())return
    const f = form.value

    try {
        
        f.id_eva
        ? await axios.put(`${staff}/eva/update/${f.id_eva}`,f,{headers:{Authorization:`Bearer ${token}`}})
        : await axios.post(`${staff}/eva/save`,f,{headers:{Authorization:`Bearer ${token}`}})
        alert('ดำเนินการสำเร็จ')
        await fetch()
        await reset()
    } catch (error) {
        console.error("Error save",error);
    }
}

const fetch = async()=>{
    try {

        const res = await axios.get(`${staff}/eva/show`,{headers:{Authorization:`Bearer ${token}`}})
        dataResult.value = res.data

        const res2 = await axios.get(`${staff}/system/showY`,{headers:{Authorization:`Bearer ${token}`}})
        round.value = res2.data

        const res3 = await axios.get(`${staff}/member/showE`,{headers:{Authorization:`Bearer ${token}`}})
        eva.value = res3.data
        
    } catch (error) {
        console.error("Error get",error);
        
    }
}

const result = computed(()=>{
    if(!search.value)return dataResult.value
    const s = search.value.toLowerCase()
    return dataResult.value.filter((item:any)=>{
        return(
            item.fname.toLowerCase().includes(s) ||
            item.lname.toLowerCase().includes(s)
        )
    })
})

const edit = async(items:any)=>{
    form.value = {...items}
}

const del = async(id_eva:number)=>{
    if(!confirm("ต้องการลบข้อมูลชุดนี้ใช่หรือไม่"))return
    try {
        await axios.delete(`${staff}/eva/delete/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        await fetch()
        await reset()
    } catch (error) {
        console.error("Error delete",error);
        
    }
}


const formatDate = (dateStr:string)=>{
    if(!dateStr)return '-'
    const date = new Date(dateStr)
    return date.toLocaleDateString('th-TH')
}

const go = (id_eva)=>{
    navigateTo({path:`/Staff/commit-eva-${id_eva}`})
}

onMounted(fetch)

</script>

<style scoped>

</style>