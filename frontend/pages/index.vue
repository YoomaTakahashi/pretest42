<template>
    <v-app class="d-flex align-center jsutify-center">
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
                                <span class="text-blue-grey-darken-3"></span>
                            </div>
                        </div>
                    </div>

                </v-col>
                <v-col cols="12" md="5" sm="8" offset-md="1">
                    <v-card rounded="xl" elevation="3">
                        <v-card-title>
                            <center><v-img src="/img/logo.png" width="20%" class="mt-3"></v-img></center>
                            <div class="text-center font-weight-bold text-title-large">สมัครสมาชิก</div>
                            <div class="text-center text-body-medium text-medium-emphasis">NTC Evaluation System</div>
                        </v-card-title>
                        <v-card-text>
                            <v-form class="mt-3" @submit.prevent="saveMember">
                                <v-row>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="ชื่อ" v-model="form.fname" :error-messages="error.fname" variant="outlined" rounded="lg"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="นามสกุล" v-model="form.lname" :error-messages="error.lname" variant="outlined" rounded="lg"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="อีเมล" v-model="form.email" :error-messages="error.email" variant="outlined" rounded="lg" prepend-inner-icon="mdi-email"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="ชื่อผู้ใช้งาน" v-model="form.username" :error-messages="error.username" variant="outlined" rounded="lg" prepend-inner-icon="mdi-account-circle"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="รหัสผ่าน" v-model="form.password" :error-messages="error.password" variant="outlined" rounded="lg" append-inner-icon="mdi-lock" :prepend-inner-icon="show ? 'mdi-eye':'mdi-eye-off'" :type="show ? 'text':'password'" @click:prepend-inner="show = !show"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-text-field label="ยืนยันรหัสผ่าน" v-model="conP" :error-messages="error.conP" variant="outlined" rounded="lg" append-inner-icon="mdi-lock" :prepend-inner-icon="show2 ? 'mdi-eye':'mdi-eye-off'" :type="show2 ? 'text':'password'" @click:prepend-inner="show2 = !show2"></v-text-field>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-select label="ประเภทสมาชิก" v-model="form.role" :error-messages="error.role" variant="outlined" rounded="lg" prepend-inner-icon="mdi-account-group" :items="typeR"></v-select>
                                    </v-col>
                                    <v-col cols="12" md="6">
                                        <v-file-input label="รูปภาพสมาชิก" v-model="pic_user" :error-messages="error.pic_user" variant="outlined" rounded="lg" prepend-icon="" accept=".png , .jpg" hint="รองรับเฉพาะไฟล์ PNG และ JPG เท่านั้น" persistent-hint></v-file-input>
                                    </v-col>
                                </v-row>
                                <v-row>
                                    <v-col cols="12" md="12">
                                        <v-btn class="text-center text-white btn-style w-50" size="large" type="submit" color="error" append-icon="mdi-arrow-right">สมัครสมาชิก</v-btn>
                                    </v-col>
                                </v-row>
                            </v-form>
                            <p class="text-center text-black text-body-medium">หากมีบัญชีอยู่แล้ว ? <nuxt-link to="/" class="text-red-lighten-2">เข้าสู่ระบบ</nuxt-link></p>
                        </v-card-text>
                    </v-card>
                </v-col>
            </v-row> 
        </v-container>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import { api } from '~/API/base'


definePageMeta({
    layout: false
})
const error = ref<Record<string,string>>({})
const pic_user = ref<File | null>(null)
const show = ref(false)
const show2 = ref(false)
const typeR = ['ฝ่ายบุคลากร','ผู้รับการประเมินผล','กรรมการประเมิน']
const conP = ref('')
const form = ref({
    fname:'',
    lname:'',
    email:'',
    username:'',
    password:'',
    role:''
})

const emailRegex = /^[^\s]+@[^\s]+\.[^\s]{2,}$/i
function validate(){
    const f = form.value
    error.value = {}
    if(!f.fname.trim())error.value.fname = 'กรุณากรอกชื่อ'
    if(!f.lname.trim())error.value.lname = 'กรุณากรอกนามสกุล'
    if(!f.email.trim())error.value.email = 'กรุณากรอกอีเมล'
    if(!f.role.trim())error.value.role = 'กรุณาเลือกประเภทสมาชิก'

    else if(!emailRegex.test(f.email.trim()))error.value.email = 'กรุณากรอกอีเมลให้ถูกต้อง'

    if(!f.username.trim())error.value.username = 'กรุณากรอกชื่อผู้ใช้'
    else if(f.username.trim().length < 4)error.value.username = 'ชื่อผู้ใช้ต้องยาวอย่างน้อย 4 ตัวอักษร'

    if(!f.password.trim())error.value.password = 'กรุณากรอกรหัสผ่าน'
    else if(f.password.trim().length < 6)error.value.password = 'รหัสผ่านต้องยาวอย่างน้อย 6 ตัวอักษร'

    if(!conP.value.trim())error.value.conP = 'กรุณายืนยันรหัสผ่าน'
    else if(conP.value.trim() !== f.password.trim())error.value.conP = 'รหัสผ่านไม่ตรงกัน'

    return Object.keys(error.value).length === 0

}

const saveMember = async()=>{
    if(!validate())return
    const formdata = new FormData
    formdata.append('pic_user',pic_user.value!)
    formdata.append('form',JSON.stringify(form.value))
    try {
        await axios.post(`${api}/auth/regis`,formdata)
        alert('ดำเนินการสำเร็จ')
        navigateTo('/',{replace:true})
    } catch (error) {
        console.error("Error regis",error);
        
    }
}

</script>

<style scoped>

</style>