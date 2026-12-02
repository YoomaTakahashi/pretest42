

<template>
    <v-app>
        <v-container>
            <v-row justify="center">
                <v-col cols="12" md="12">
                    <page-header title="จัดการตัวชี้วัดการประเมิน" subtitle="จัดการข้อมูลตัวชี้วัดการประเมิน" icon="mdi-chart-box-outline"></page-header>

                    <v-alert class="my-2" v-if="danger" type="error" variant="tonal">{{ danger }}</v-alert>

                    <v-card rounded="xl" elevation="3">
                        <v-card-title>
                            <div class="ma-3 d-flex align-center">
                                <v-avatar :icon="form.id_indicate ? 'mdi-pencil':'mdi-plus'" color="#647687" class="me-2"></v-avatar>
                                <div class="text-title-large font-weight-bold mx-2">{{ form.id_indicate ? 'แก้ไขข้อมูลตัวชี้วัดการประเมิน':'เพิ่มข้อมูลตัวชี้วัดการประเมิน' }}</div>
                            </div>
                        </v-card-title>
                        <v-card-text>
                            <v-form class="mt-3" @submit.prevent="saveMember">
                                <v-row>
                                    <v-col cols="12" md="6">
                                        <v-select label="หัวข้อการประเมิน" v-model="form.id_topic" :error-messages="error.id_topic" variant="outlined" rounded="lg" :items="topics.map((t)=>({title:t.name_topic,value:t.id_topic}))"></v-select>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="ชื่อตัวชี้วัด" v-model="form.name_indicate" :error-messages="error.name_indicate" variant="outlined" rounded="lg"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="12">
                                        <v-textarea label="รายละเอียดตัวชี้วัด" v-model="form.detail_indicate" :error-messages="error.detail_indicate" rows="3" variant="outlined" rounded="lg"></v-textarea>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-select label="น้ำหนักคะแนน" v-model="form.point_indicate" :error-messages="error.point_indicate" variant="outlined" rounded="lg" :items="[1,2,3,4,5]"></v-select>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-select label="ประเภทตัวเลือก" v-model="form.check_indicate" :error-messages="error.check_indicate" variant="outlined" rounded="lg" :items="[{title:'มี',value:'y'},{title:'ไม่มี',value:'n'}]"></v-select>
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <center>
                                            <v-btn class="text-center ma-2" type="submit" color="primary" prepend-icon="mdi-content-save">{{form.id_indicate ? 'อัปเดต':'บันทึก'}}</v-btn>
                                            <v-btn class="text-center ma-2" @click="reset()" color="error" prepend-icon="mdi-close" variant="tonal">ยกเลิก</v-btn>
                                        </center>
                                        
                                    </v-col>
                                </v-row>
                            </v-form>
                        </v-card-text>
                    </v-card>
                    <v-card rounded="xl" elevation="3" class="mt-3">
                        <div class="d-flex align-center ma-2">
                            <v-icon icon="mdi-chart-box-outline" class="mx-2"></v-icon>
                            <div class="text-title-large font-weight-bold">ตัวชี้วัดการประเมิน</div>
                        </div>
                        <v-text-field label="ค้นหา" v-model="search" prepend-inner-icon="mdi-magnify" variant="outlined" class="ma-2"></v-text-field>
                        <v-table hover>
                            <thead>
                                <tr>
                                    <th class="text-center">ลำดับ</th>
                                    <th class="text-center">หัวข้อการประเมิน</th>
                                    <th class="text-center">ตัวชี้วัดการประเมิน</th>
                                    <th class="text-center">รายละเอียดตัวชี้วัด</th>
                                    <th class="text-center">น้ำหนักคะแนน</th>
                                    <th class="text-center">ประเภทตัวเลือก</th>
                                    <th class="text-center">จัดการ</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(items,index) in result" :key="items.id_indicate">
                                    <td class="text-center">{{ index+1 }}</td>
                                    <td class="text-center">{{ items.name_topic }}</td>
                                    <td class="text-center">{{ items.name_indicate }}</td>
                                    <td class="text-center">{{ items.detail_indicate || '-' }}</td>
                                    <td class="text-center">{{ items.point_indicate }}</td>
                                    <td class="text-center">{{ items.check_indicate === 'y' ? 'มี (ตัวเลือกแบบ select)':'ไม่มี (ผู้ใช้กรอกข้อมูลเอง)' }}</td>
                                    <td class="text-center">
                                        <center>
                                            <v-btn rounded="circle" size="small" icon="mdi-pencil" variant="tonal" color="warning" class="ma-1" @click="edit(items)"></v-btn>
                                            <v-btn rounded="circle" size="small" icon="mdi-delete" variant="tonal" color="error" class="ma-1" @click="del(items.id_indicate)"></v-btn>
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
const pic_user = ref<File | null>(null)
const search = ref('')
const danger = ref('')
const dataResult = ref([])
const topics = ref([])
const form = ref({
    id_indicate:null,
    id_topic:'',
    name_indicate:'',
    detail_indicate:'',
    point_indicate:'',
    check_indicate:''
})
const reset = ()=>{
    form.value = {
        id_indicate:null,
        id_topic:'',
        name_indicate:'',
        detail_indicate:'',
        point_indicate:'',
        check_indicate:''
    }
}


function validate(){
    const f = form.value
    error.value = {}
    if(!f.id_topic)error.value.id_topic = 'กรุณาเลือกหัวข้อการประเมิน'
    if(!f.name_indicate.trim())error.value.name_indicate = 'กรุณากรอกชื่อตัวชี้วัดการประเมิน'
    if(!f.point_indicate)error.value.point_indicate = 'กรุณาเลือกน้ำหนักคะแนน'
    if(!f.check_indicate)error.value.check_indicate = 'กรุณาเลือกประเภทตัวเลือก'
    return Object.keys(error.value).length === 0

}

const token = import.meta.client ? localStorage.getItem('token'):null

const saveMember = async()=>{
    if(!validate())return
    const f = form.value

    try {
        
        f.id_indicate
        ? await axios.put(`${staff}/indicate/update/${f.id_indicate}`,f,{headers:{Authorization:`Bearer ${token}`}})
        : await axios.post(`${staff}/indicate/save`,f,{headers:{Authorization:`Bearer ${token}`}})
        alert('ดำเนินการสำเร็จ')
        await fetch()
        await reset()
    } catch (error) {
        console.error("Error save",error);
    }
}

const fetch = async()=>{
    try {
        
        const res = await axios.get(`${staff}/topic/show`,{headers:{Authorization:`Bearer ${token}`}})
        topics.value = res.data

        const res2 = await axios.get(`${staff}/indicate/show`,{headers:{Authorization:`Bearer ${token}`}})
        dataResult.value = res2.data
        
    } catch (error) {
        console.error("Error get",error);
        
    }
}

const result = computed(()=>{
    if(!search.value)return dataResult.value
    const s = search.value.toLowerCase()
    return dataResult.value.filter((item:any)=>{
        return(
            item.name_indicate.toLowerCase().includes(s)
        )
    })
})

const edit = async(items:any)=>{
    form.value = {...items}
}

const del = async(id_indicate:number)=>{
    if(!confirm("ต้องการลบข้อมูลชุดนี้ใช่หรือไม่"))return
    try {
        await axios.delete(`${staff}/indicate/delete/${id_indicate}`,{headers:{Authorization:`Bearer ${token}`}})
        await fetch()
        await reset()
    } catch (error) {
        console.error("Error delete",error);
        
    }
}

onMounted(fetch)

</script>

<style scoped>

</style>