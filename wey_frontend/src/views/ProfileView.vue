<template>
    <div>
        <div class="max-w-7xl mx-auto grid grid-cols-4 gap-4">
            <div class="main-left col-span-1">
                <div class="p-4 bg-white border border-gray-200 text-center rounded-lg justify-center flex flex-col items-center">
                    <img :src="user.get_avatar" class="mb-7 rounded-full w-32 h-32 " />
                    <p><strong>{{user.name}}</strong></p>

                    <div class="mt-6 flex space-x-8 justify-around" v-if="user.id">
                        <p class="text-xs text-gray-500"><RouterLink :to="{name: 'friends', params:{id: user.id}}">{{user.friends_count}} friends</RouterLink> </p>
                        <p class="text-xs text-gray-500">{{user.posts_count}} posts</p>
                    </div>
                    <div class="mt-6">
                        <button class="inline-bock py-4 px-3 bg-purple-600 text-sm text-white rounded-lg" @click="sendFriendshipRequest" v-if="userStore.user.id !== user.id && can_send_friendship_request">Ask for friendship</button>
                        <button class="inline-bock py-4 px-3 mt-4 bg-purple-600 text-sm text-white rounded-lg" @click="sendDirectMessage" v-if="userStore.user.id !== user.id">Send direct message</button>
                        <RouterLink class="inline-bock py-4 px-3 mt-4 bg-purple-600 text-sm text-white rounded-lg" to="/profile/edit" v-if="userStore.user.id === user.id">Edit profile</RouterLink>
                    </div>
                </div>

            </div>
            <div class="main-center col-span-2 space-y-4">
                <div class="p-4 bg-white border border-gray-200 text-center rounded-lg" v-if="userStore.user.id === user.id">
                    <FeedForm v-bind:user="user"/>

                </div>
                <div class="p-4 bg-white border border-gray-200 rounded-lg" v-for="post in posts" v-bind:key="post.id">
                    <FeedItem v-bind:user="user" v-bind:posts="posts"/>
                </div>
                        
            </div>
            <div class="main-right col-span-1 space-y-4">
                <PeopleYouMayKnow />
                <Trends />
                
            </div>

        </div>
    </div>

</template>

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

<script>
import axios from 'axios';
import PeopleYouMayKnow from '@/components/PeopleYouMayKnow.vue';
import Trends from '@/components/Trends.vue';
import { useUserStore } from '@/stores/user';
import { useToastStore } from '@/stores/toast';
import FeedItem from '@/components/FeedItem.vue';
import FeedForm from '@/components/FeedForm.vue';

export default {
    name: 'FeedView',
    setup() {
        const userStore = useUserStore()
        const toastStore = useToastStore()
        return {
        userStore,
        toastStore
        } 
  },
    components: {
        PeopleYouMayKnow,
        Trends,
        FeedItem,
        FeedForm,
    },
    data() {
        return {
            posts: [],
            user: {
                id: null,
                name: '',
              
            },

            can_send_friendship_request: null,

        }
    },
    mounted() {
        this.getFeed()
    },
    watch: {
        '$route.params.id': {
            handler: function() {
                console.log('changed')
                this.getFeed()
            },
            deep: true,
            // immediate: true,
        }
    },
    methods: {
        onFileChange(e){
            const file = e.target.files[0]
            this.url = URL.createObjectURL(file)
        },
        sendDirectMessage() {
            console.log('sendDirectMessage')
            axios.get(`/api/chat/${this.$route.params.id}/get-or-create/`)
            .then(response => {
                console.log(response.data)
                this.$router.push('/chat')
            })
            .catch(error => {
                console.log('error', error)
            })
        },
        sendFriendshipRequest() {
            axios.post(`/api/friends/${this.$route.params.id}/request/`)
            .then(response => {
                this.can_send_friendship_request = false
                console.log('data', response.data)
                
                if (response.data.message == 'request already sent') {
                    this.toastStore.showToast(5000, 'The request has already been sent', 'bg-red-300')
                } else {
                    this.toastStore.showToast(5000, 'The request was sent', 'bg-emerald-300')
                }

            })
            .catch(error => {
                console.log('error', error)
            })
        },
        getFeed() {
            axios.get(`/api/posts/profile/${this.$route.params.id}/`)
            .then(response => {
                console.log('data', response.data)
                this.posts = response.data.posts
                this.user = response.data.user
                this.can_send_friendship_request = response.data.can_send_friendship_request
            })
            .catch(error => {
                console.log('error', error)
            })
        },

    }
}


</script>