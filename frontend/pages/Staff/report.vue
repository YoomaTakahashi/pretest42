<template>
    <v-app>
        <v-container>
            <v-row justify="center">
                <v-col cols="12" md="12">
                    <page-header title="รายงานการประเมิน" subtitle="รายงานผลการประเมินเป็นเอกสาร" icon="mdi-printer"></page-header>

                    <v-row>
                        <v-col cols="12" md="6" v-for="c in card" :key="c.title">
                            <v-card rounded="xl" elevation="3" class="pa-3" :to="c.link">
                                <v-list bg-color="transparent">
                                    <v-list-item :title="c.title" :subtitle="c.detail" :prepend-icon="c.icon" class="px-0"></v-list-item>
                                </v-list>
                            </v-card>
                        </v-col> 
                    </v-row>
                </v-col>
            </v-row> 
        </v-container>
    </v-app>
</template>

<script setup lang="ts">
import axios from 'axios'
import { api, staff } from '~/API/base'
import PageHeader from '~/components/PageHeader.vue'

const card = [
    {title:'รายงานผู้รับการประเมิน',detail:'รายงานข้อมูลรายชื่อผู้รับการประเมิน',icon:'mdi-account-school',link:'/Staff/re_eva'},
    {title:'รายงานกรรมการประเมิน',detail:'รายงานข้อมูลรายชื่อกรรมการประเมิน',icon:'mdi-account-star',link:'/Staff/re_commit'},
]


</script>

<style scoped>

</style>