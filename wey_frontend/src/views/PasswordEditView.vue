<template>
    <div class="max-w-7xl mx-auto grid grid-cols-2 gap-4">
        <div class="main-left">
            <div class="p-12 bg-white border border-gray-200 rounded-lg">
                <h1 class="mb-6 text-2xl">Change password</h1>
                <p class="mb-6 text-gray-500">
                    reset your password for more security!
                </p>
            </div>
            
        </div>
        <div class="main-right">
            <div class="p-12 bg-white border border-gray-200 rounded-lg">
                <form class="space-y-6" v-on:submit.prevent="submitForm">
                    <div>
                        <label>Old Password</label><br>
                        <input type="password" v-model="form.old_password" placeholder="Your old password" class="w-full mt-2 py-4 px-6 border border-gray-200 rounded-lg">

                    </div>
                    <div>
                        <label>New Password</label><br>
                        <input type="password" v-model="form.newpassword1" placeholder="Your new password" class="w-full mt-2 py-4 px-6 border border-gray-200 rounded-lg">

                    </div>

                    <div>
                        <label>Repeat password</label><br>
                        <input type="password" v-model="form.newpassword2" placeholder="Repeat password" class="w-full mt-2 py-4 px-6 border border-gray-200 rounded-lg">

                    </div>

                    <template v-if="errors.length > 0">
                        <div class="bg-red-300 text-white rounded-lg p-6">
                            <p v-for="error in errors" v-bind:key="error">{{ error }}</p>
                        </div>
                    </template>

                    <div>
                        <button class="py-4 px-6 bg-purple-600 text-white rounded-lg">Save changes</button>
                    </div>
                </form>
            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios';
import { defineComponent } from 'vue'
import { useToastStore } from '@/stores/toast';
import { useUserStore } from '@/stores/user';


export default defineComponent({
    name: 'ProfileEditView',
    setup() {
        const toastStore = useToastStore()
        const userStore = useUserStore()

        return {
            toastStore,
            userStore
        }
    },
    data() {
        return {
            form: {
                old_password: '',
                newpassword1: '',
                newpassword2: '',

            },
            errors: [],

        }
    },
    methods: {
        submitForm() {
            this.errors = []
            
            if (this.form.password1 !== this.form.password2) {
                this.errors.push('The password does not match')
            }

            if (this.errors.length === 0) {
                let formData = new FormData()
                formData.append('old_password', this.form.old_password)
                formData.append('newpassword1', this.form.newpassword1)
                formData.append('newpassword2', this.form.newpassword2)

                axios.post('/api/editpassword/', formData, {
                    headers: {
                        "Content-Type": "multipart/form-data",
                        
                    }
                })
                .then(response => {
                    if (response.data.message === 'success') {
                        this.toastStore.showToast(5000, 'The password has updated', 'bg-emerald-500')
                 
                       this.$router.push(`/profile/${this.useStore.user.id}`)
                       //edit the user store in the browser
                    } else {
                        const data = JSON.parse(response.data.message)
                        for(const key in data) {
                            this.errors.push(data[key][0].message)
                        }
                        this.toastStore.showToast(5000, `${response.data.message}, Please try again`, 'bg-red-300')
                    }
                })
                .catch(error => {
                    console.log('error', error)
                })
            }
        }
    }
})
</script>
