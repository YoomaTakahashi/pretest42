<template>
    <v-container>

        <PageHeader title="ดำเนินการประเมิน" subtitle="ใส่คะแนนประเมิน 1-4 และ ใส่ข้อเสนอแนะได้" icon="mdi-clipboard-edit" color="#007fff"></PageHeader>
        
        <v-form v-if="user.status_commit === 'n'" @submit.prevent="saveScore">
            <v-card elevation="5" rounded="xl" class="pa-5 mb-6">
                <v-list-item :title="`${user.fname}-${user.lname}`" :subtitle="`รอบที่${user.round_sys} ปี ${user.year_sys}`" prepend-icon="mdi-account-circle"></v-list-item>
            </v-card>

            <v-card rounded="xl" class="mb-6" elevation="4" v-for="(topic,t) in topics" :key="topic.id_topic">
                <v-card-title class="pa-4 bg-grey">{{ Number(t)+1 }}.{{ topic.name_topic }}</v-card-title>

                <v-card-text v-for="(indicate,i) in topic.indicates" :key="indicate.id_indicate" class="pa-4 mb-4" >
                    <div class="text-title-medium font-weight-bold">{{ Number(t)+1 }}.{{ Number(i)+1 }}.{{ indicate.name_indicate }}</div>
                    <div class="text-body-medium">รายละเอียดตัวชี้วัด : {{ indicate.detail_indicate }}</div>
                    <v-chip class="me-2 mb-4" variant="outlined" size="small">น้ำหนักคะแนน : {{ indicate.point_indicate }}</v-chip>
                    <v-chip class="mb-4" color="info" variant="outlined" size="small">คะแนนเต็ม : {{ indicate.point_indicate*4 }}</v-chip>
                    <v-alert variant="tonal" elevation="4" density="compact" icon="mdi-account-edit" class="mb-4" rounded="lg"  >
                        <div>รายละเอียดที่ผู้รับการประเมิน : {{ indicate.detail_eva }}</div>
                        <div class="mt-1">
                            ไฟล์เอกสาร
                            <v-btn v-if="indicate.file_eva" prepend-icon="mdi-eye" @click="view(indicate.file_eva)" rounded="lg" variant="outlined" color="info">เปิดดู</v-btn>
                            <span v-else>-</span>
                        </div>
                    </v-alert>

                    <v-row>
                        <v-col cols="12" md="12">
                            <v-select v-if="indicate.check_indicate === 'y'" :items="[1,2,3,4]" variant="outlined" rounded="lg" label="ใส่คะแนน 1-4 " v-model="indicate.score" ></v-select>
                            <v-text-field v-else :items="[1,2,3,4]" variant="outlined" rounded="lg" v-model="indicate.score" label="ใส่คะแนน 1-4 " @input="indicate.score > 4 ? indicate.score = 4 :null" min="1" type="number" ></v-text-field>                           
                        </v-col>
                    </v-row>
                    <v-divider v-if="Number(i) < topic.indicates.length - 1"></v-divider>
                </v-card-text>
            </v-card>
            <v-card rounded="xl" elevation="3" class="mb-5 pa-5">
                <v-textarea label="คำอธิบายเพิ่มเติม (ถ้ามี)" variant="outlined" rows="2" rounded="lg" auto-grow hide-details v-model="detail_commit"></v-textarea>
            </v-card>
            <div class="text-center">
                <v-btn color="#007fff" prepend-icon="mdi-content-save" type="submit" rounded="lg">บันทึกคะแนน</v-btn>
            </div>
        </v-form>
        <v-alert color="warning" variant="tonal" type="warning" v-else-if="user.status_eva === 1" rounded="xl" elevation="4">ยังไม่ได้ประเมินตนเอง</v-alert>
        <v-alert color="green" variant="tonal" type="success" v-else-if="user.status_commit === 'y'" rounded="xl" elevation="4">ประเมินสำเร็จ</v-alert>
        <v-alert type="error" variant="tonal" v-else rounded="xl" elevation="4">ไม่มีแบบประเมิน</v-alert>
        <div class="text-center mt-4">
            <v-btn color="grey" prepend-icon="mdi-arrow-left" to="/Committee/Check_confirm" variant="outlined">ย้อนกลับ</v-btn>
        </div>
    </v-container>
</template>

<script setup lang="ts">
import axios from 'axios';
import { eva,api, commit } from '~/API/base';

const user  = ref<any>({})
const topics = ref<any>([])
    const detail_commit = ref('')
const view = (file:string)=>{
    const url = new URL(`/uploads/file_eva/${file}`,api).href
    window.open(url,'_blank')
}

const id_eva = useRoute().params.id_eva
const  fetch = async()=>{
    const token = localStorage.getItem('token')
    try {
        const res = await axios.get(`${commit}/save/user/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        user.value = res.data
        const res2 = await axios.get(`${commit}/save/topic/${id_eva}`,{headers:{Authorization:`Bearer ${token}`}})
        topics.value = res2.data
    } catch (error) {
        console.error('Error get',error)
    }
}

onMounted(fetch)


const saveScore = async () => {
    const token = localStorage.getItem('token')
    const formData = new FormData()
    const allScore = topics.value.flatMap((t:any)=>
    t.indicates.map((i:any)=>{
        return {
            id_topic:t.id_topic,
            id_indicate:i.id_indicate,
            score:i.score,
        }
    })
    )
    if(allScore.some((s:any)=> !s.score)){
        alert('กรุณากรอกคะแนนให้สมบูรณ์')
        return
    }
    formData.append('scores',JSON.stringify(allScore))
    const detail_commitTo = detail_commit.value && detail_commit.value.trim()
    formData.append('detail_commit',detail_commitTo)
    try {
        await axios.post(`${commit}/save/save/${id_eva}`,formData,{headers:{Authorization:`Bearer ${token}`}})
        alert('ประเมินสำเร็จ')
        fetch()
    } catch (error) {
        console.error('Error post',error)
    }
}
</script>

<style scoped>

</style>