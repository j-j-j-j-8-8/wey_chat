<template>
    <div class="max-w-7xl mx-auto grid grid-cols-4 gap-4">

        <div class="main-center col-span-3 space-y-4 ">
            

            
            

           
            <!--<div class="p-4 bg-white border border-gray-200 rounded-lg">
                <div class="mb-6 flex items-center justify-between">
                    <div class="flex items-center space-x-6">
                        <img src="https://i.pravatar.cc/300?img=70" class="w-[40px] rounded-full">
                        <p><strong>Code with me</strong></p>
                    </div>
                    <p class="text-gray-600">18 minutes ago</p>
                </div>
                <img src="https://images.unsplash.com/photo-1661956602868-6ae368943878?ixlib=rb-4.0.3&amp;ixid=MnwxMjA3fDF8MHxwaG90by1wYWDLFHx8fGVuDb8fHx8&amp;auto=format&amp;fit=crop&amp;w=2670&amp;q=80" class="w-full rounded-lg">
        
                <div class="my-6 flex justify-between">
                    <div class="flex space-x-6">
                        <div class="flex items-center space-x-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                            </svg>
                            <span class="text-gray-500 text-xs">82 likes</span>

                        </div>
                        <div class="flex items-center space-x-2">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.76c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.076-4.076a1.526 1.526 0 0 1 1.037-.443 48.282 48.282 0 0 0 5.68-.494c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                            </svg>
                            <span class="text-gray-500 text-xs">0 comments</span>
                        </div>
                    </div>
                    <div>
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 12.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5ZM12 18.75a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z" />
                        </svg>

                    </div>
                </div>
                
            </div>-->
            <div class="p-4 bg-white border border-gray-200 rounded-lg" v-if="post.id">
              <FeedItem v-bind:post="post" />
            </div>
            <div class="p-4 ml-12 bg-white border border-gray-200 rounded-lg" v-for="comment in post.comments" v-bind:key="comment.id">
                <CommentItem v-bind:comment="comment" />
            </div>
            
            <div class="bg-white border border-gray-200 rounded-lg">
                <form v-on:submit.prevent="submitForm" method="post">
                    <div class="p-4">
                        <textarea v-model="body" class="p-4 w-full bg-gray-100 rounded-lg" placeholder="What do you want to comment?"></textarea>
                    </div>
                    <div class="p-4 border-t border-gray-100">
                        <button href="#" class="inline-bock py-4 px-6 bg-purple-600 text-white rounded-lg">Comment</button>
                    </div>
                </form>
            </div>
        
            
    </div>
    <div class="main-right col-span-1 space-y-4">
        <PeopleYouMayKnow />
        <Trends />
        
    </div>

    </div>
</template>

<script>
import axios from 'axios';
import PeopleYouMayKnow from '@/components/PeopleYouMayKnow.vue';
import Trends from '@/components/Trends.vue';
import { useUserStore } from '@/stores/user';
import FeedItem from '@/components/FeedItem.vue';
import CommentItem from '@/components/CommentItem.vue';
export default {
    name: 'PostView',
    setup() {
        const userStore = useUserStore()
        userStore.initStore()
        return {
        userStore
        } 
    },
    components: {
        PeopleYouMayKnow,
        Trends,
        FeedItem,
        CommentItem,
    },
    
    data() {
        return {
            post: {
                id: null,
                comments: [],
            },
            body: '',
           

        }
    },
    mounted() {
        this.getPost()
    },
    methods: {
        getPost() {
            axios.get(`/api/posts/${this.$route.params.id}/`)
            .then(response => {
                console.log('data', response.data)
                this.post = response.data.post
            })
            .catch(error => {
                console.log('error', error)
            })
        },
        submitForm() {
            console.log('submitForm', this.body)
            axios.post(`/api/posts/${this.$route.params.id}/comment/`, {'body': this.body} )
            .then(response => {
                console.log('data', response.data)
                this.post.comments.push(response.data)
                this.post.comments_count += 1
                this.body = ''
            })
            .catch(error => {
                console.log('error', error)
            })
        }
    }
}
</script>