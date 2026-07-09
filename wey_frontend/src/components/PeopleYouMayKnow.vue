
<template>
  <div>
            <div class="p-4 bg-white border border-gray-200 rounded-lg">
                
                <h3 class="mb-6 text-xl">People you may know</h3>
                <div class="space-y-4">
                    <div class="flex items-center justify-between" v-for="user in users" v-bind:key="user.id">
                        <div class="flex items-center space-x-2 flex flex-col items-center">
                            
                            
                            <img :src="user.get_avatar" class="w-12 h-12 rounded-full">
                            <p class="text-xs"><strong>{{ user.name }}</strong></p>
                        </div>
                        <RouterLink :to="{name: 'profile', params: {id: user.id}}" class="py-2 px-3 bg-purple-600 text-white text-xs rounded-lg">Show</RouterLink>
                    </div>
                </div>

            </div>
        
  </div>
</template>

<script>

import axios from 'axios';
export default {
    
    data() {
        return {
            users: []
        }
    },
    mounted() {
        this.getFriendSuggestions()
    },
    methods: {
        getFriendSuggestions() {
            axios.get('/api/friends/suggested/')
            .then(response => {
                this.users = response.data
                console.log(response.data)
            })
            .catch(error => {
                console.log('Error', error)
            })
        }
    }
}

</script>
