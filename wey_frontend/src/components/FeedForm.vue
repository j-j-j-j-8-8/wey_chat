<template>
    <div>
        <form v-on:submit.prevent="submitForm" method="post">
            <div class="p-4">
                <textarea v-model="body" class="p-4 w-full bg-gray-100 rounded-lg" placeholder="What are you thinking about?"></textarea>
                <label class="flex items-center mt-3">
                    <input type="checkbox" v-model="is_private" class="mr-2"> Private
                </label>
                <div id="preview" v-if="url" class="w-[100px] mt-2 rounded-xl">
                    <img :src="url" />
                </div>
            </div>
            <div class="p-4 border-t border-gray-100 flex justify-between">
                
                <label class="inline-bock py-4 px-6 bg-gray-600 text-white rounded-lg"><input type="file" ref="file" @change="onFileChange">Attach image</label>
                <button class="inline-bock py-4 px-6 bg-purple-600 text-white rounded-lg">Post</button>
            </div>
        </form>
    </div>
    
</template>

<script>
import axios from 'axios';
export default {
    props: {
        user: Object,
        posts: Array
    },

    data() {
        return {
            body: '',
            is_private: false,
            url: null,
        }
    },
    methods: {
                submitForm() {
            console.log('submitForm', this.body)
            let formData = new FormData()
            formData.append('image', this.$refs.file.files[0])
            formData.append('body', this.body)
            formData.append('is_private', this.private)
            axios.post('/api/posts/create/', formData, {
                     headers: {
                        "Content-Type": "multipart/form-data",
                        
                    }}
             ).then(response => {
                console.log('data', response.data)
                this.posts.unshift(response.data)
                this.body = ''
                this.private = false
                this.url = null
                
                if (this.user) {
                    this.user.posts_count += 1
                }
                
                
            })
            .catch(error => {
                console.log('error', error)
            })
        }
    }
}

</script>
<style scoped>
input[type="file"] {
    display: none
} 

.custom-file-upload {
    border: 1px solid #ccc;
    display: inline-block;
    padding: 6px 12px;
    cursor: pointer;
}
</style>