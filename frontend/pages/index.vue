<template>
    <v-app class="bg-style">
        <v-main class="d-flex align-center">
            <v-container>
                <v-row justify="center" align="center">
                    <v-col cols="12" md="6"> 

                        <div>
                            <div class="text-center text-md-start">
                                <div class="logo-box mb-6 mx-auto mx-md-0">
                                    <div class="logo-ring"></div>
                                    <v-sheet rounded="circle" width="150" height="150" elevation="3" class="d-flex logo-float align-center justify-center">
                                        <v-img src="/img/logo.png" width="150" height="150"></v-img>
                                    </v-sheet>
                                </div>
                                <div class="text-display-small font-weight-bold mb-1">
                                    <span class="text-blue-grey-darken-3">วิทยาลัยเทคนิค</span><span class="text-red-lighten-2">น่าน</span>
                                </div>
                                <div class="text-body-medium text-medium-emphasis mb-4">
                                    NTC Evaluation System ๐ ระบบประเมินบุคลากร 
                                </div>
                                <ClientOnly>
                                    <v-chip variant="elevated" color="white" size="x-large" class="mb-6 text-black">
                                        <v-icon icon="mdi-circle" color="success" size="15" class="mx-1 blink"></v-icon>
                                        <div class="text-title-large font-weight-bold mx-1">{{ time }}</div>
                                        <div class="text-body-medium text-medium-emphasis mx-1">{{ date }}</div>
                                    </v-chip>
                                </ClientOnly>
                                <v-card elevation="3" rounded="xl" variant="outlined" class="bg-white pa-4">
                                    <v-list bg-color="transparent">
                                        <v-list-item v-for="r in roles" :key="r.title" :title="r.title" :subtitle="r.detail" :prepend-icon="r.icon" class="px-0"></v-list-item>
                                    </v-list>
                                </v-card>
                            </div>
                        </div>

                    </v-col>
                    <v-col cols="12" md="5" sm="8" offset-md="1">
                        <v-card class="pa-8" rounded="xl" elevation="3">
                            <v-chip size="small" variant="tonal" color="info" prepend-icon="mdi-clock" class="mb-2">{{ greeting }}</v-chip>
                            <div class="d-flex align-center mb-1">
                                <v-img src="/img/logo.png" max-width="36" height="36"></v-img>
                                <div class="text-title-large font-weight-bold">เข้าสู่ระบบ</div>
                            </div>
                            <div class="text-body-medium text-medium-emphasis">กรุณาเข้าสู่ระบบเพื่อใช้งาน</div>
                            <v-alert v-if="error" variant="tonal" density="compact" type="error" class="my-3 shake">{{ error }}</v-alert>
                            <v-form class="mt-3" @submit.prevent="login">
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <v-text-field label="ชื่อผู้ใช้งาน" v-model="username" variant="outlined" rounded="lg" prepend-inner-icon="mdi-account-circle"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="12">
                                        <v-text-field label="รหัสผ่าน" v-model="password" variant="outlined" rounded="lg" prepend-inner-icon="mdi-lock" :append-inner-icon="show ? 'mdi-eye':'mdi-eye-off'" :type="show ? 'text':'password'" @click:append-inner="show = !show"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="12">
                                        <v-select label="ประเภทสมาชิก" v-model="role" variant="outlined" rounded="lg" prepend-inner-icon="mdi-account-group" :items="typeR"></v-select>
                                    </v-col>
                                    <v-col cols="12" md="12">
                                        <v-checkbox label="จดจำฉัน" v-model="remember" variant="outlined" rounded="lg" density="compact" hide-details></v-checkbox>
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <center>    
                                            <v-btn class="text-center text-white btn-style" block size="large" type="submit" color="error" append-icon="mdi-arrow-right">เข้าสู่ระบบ</v-btn>
                                        </center>
                                    </v-col>
                                </v-row>
                            </v-form>
                            <p class="text-center text-black text-body-medium">หากไม่มีบัญชี ? <nuxt-link to="/regis" class="text-red-lighten-2">สมัครสมาชิก</nuxt-link></p>
                        </v-card>
                    </v-col>
                </v-row> 
            </v-container>
        </v-main>
        
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import auth from '~/API/auth'
import { api } from '~/API/base'


definePageMeta({
    layout: false
})
const error = ref('')
const pic_user = ref<File | null>(null)
const show = ref(false)
const remember = ref(false)
const typeR = ['ฝ่ายบุคลากร','ผู้รับการประเมินผล','กรรมการประเมิน']

const roles = [
    {title:'ฝ่ายบุคลากร',detail:'จัดการการประเมินเช่น รอบการประเมิน และ แบบประเมิน',icon:'mdi-account-tie'},
    {title:'ผู้รับการประเมินผล',detail:'ประเมินตนเองพร้อมแนบหลักฐาน และเอกสารการประเมินตนเอง',icon:'mdi-account-school'},
    {title:'กรรมการประเมิน',detail:'ประเมินผู้รับการประเมินผล พร้อมแนบลายเซ็น',icon:'mdi-account-star'},
]

const username = ref('')
const password = ref('')
const role = ref('')

const now = ref(new Date())

let timer: any

onMounted(()=>{
    timer = setInterval(()=>(now.value = new Date()),1000)

    const saved = localStorage.getItem('saveUser')

    if(saved){
        username.value = saved
        remember.value = true
    }
})

const time = computed(()=>now.value.toLocaleTimeString('th-TH'))
const date = computed(()=> now.value.toLocaleDateString('th-Th',{weekday:'long',day:'numeric',month:'short',year:'numeric'}))

const greeting = computed(()=>{
    const h = now.value.getHours()
    if(h < 12)return 'สวัสดีตอนเช้า'
    if(h < 17)return 'สวัสดีตอนบ่าย'
    if(h < 20)return 'สวัสดีตอนเย็น'
    return 'สวัสดียามค่ำ'

})

onUnmounted(()=> clearInterval(timer))

const login = async()=>{
    try {
        const res = await auth.login({
            username:username.value,
            password:password.value,
            role:role.value
        })
        localStorage.setItem('token',res.data.token)

        if(remember.value)localStorage.setItem('saveUser',username.value)
        else localStorage.removeItem('saveUser')

        if(res.data.statusPw)localStorage.setItem('statusPw','n')
        else localStorage.removeItem('statusPw')

        if(res.data.statusPw)return navigateTo('/Evaluatee/changePw',{replace:true})

        alert('ดำเนินการสำเร็จ')
        const useRole = res.data.role
        if(useRole === 'ฝ่ายบุคลากร')useRouter().push('/Staff')
        if(useRole === 'ผู้รับการประเมินผล')useRouter().push('/Evaluatee')
        if(useRole === 'กรรมการประเมิน')useRouter().push('/Committee')
    } catch (err:any) {
        console.error("Error login",err);
        error.value = err.response?.data?.message || 'เข้าสู่ระบบไม่สำเร็จ'
    }
}
</script>

<style scoped>

.bg-style{
    background: linear-gradient(135deg,white 0%,rgb(255, 233, 233) 30%,rgb(224, 244, 255) 70%);
}

.btn-style{
    background: linear-gradient(135deg,rgb(255, 100, 100) 30%,rgb(255, 74, 120) 70%);
}

.btn-style:hover{
    background: linear-gradient(135deg,rgb(255, 100, 100) 30%,rgb(255, 74, 120) 70%);
    box-shadow: 0px 3px 10px 3px rgb(255, 160, 176);
}

.btn-style:active{
    background: linear-gradient(135deg,rgb(255, 100, 100) 30%,rgb(255, 74, 120) 70%);
    transform: scale(0.95);
}


.logo-box{
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 195px;
    height: 195px;
}

.logo-float{
    
    animation: float 2s linear infinite;
}

.logo-ring{
    position: absolute;
    inset: 0;
    border: 3px solid transparent;
    border-radius: 50%;
    border-top-color:rgb(255, 59, 59) ;
    border-bottom-color:rgb(0, 174, 255) ;
    animation: spin 2s linear infinite;
}

.blink{
    animation: blink 1s linear infinite;
}

.shake{
    animation: shake 0.3s linear;
}

@keyframes float{
    50% {transform: translateY(-6px);}
    50% {transform: translateY(6px);}
}

@keyframes shake{
    50% {transform: translateX(-3px);}
    50% {transform: translateX(6px);}
}

@keyframes blink{
    to {opacity: 0.5;}
}

@keyframes spin{
    to {transform: rotate(360deg);}
}

</style>