<template>
    <div class="max-w-7xl mx-auto grid grid-cols-4 gap-4">

        <div class="main-center col-span-3 space-y-4">
            <template v-if="notifications.length" >
            <div class="p-4 bg-white border border-gray-200 rounded-lg flex " v-for="notification in notifications" v-bind:key="notification.id" >
                <div class="p-4 bg-gray-200 border border-gray-200 rounded-lg">{{notification.body}}
                    <button class="py-4 px-6 bg-purple-600 text-white rounded-lg " @click="readNotification(notification)">Read more</button>
                </div>

            </div>
            </template>
            <div class="p-4 bg-white border border-gray-200 rounded-lg flex" v-else>
                You do not have any new notification.
            </div> 

        </div>
    </div>
</template>

<script>
import axios from 'axios';

export default {
    name: 'NotificationsView',

    data() {
        return {
            notifications: []
        }
    },
    mounted() {
        this.getNotifications()
    },
    methods: {
        getNotifications(){
            axios.get('/api/notifications/')
            .then(response => {
                console.log(response.data)
                this.notifications = response.data
            })
            .catch(error => {
                console.log('Error: ', error)
            })
        },
        async readNotification(notification) {
            console.log('readNotification', notification.id)
            await axios.post(`/api/notifications/read/${notification.id}/`)
                .then(response => {
                    console.log(response.data)

                    if(notification.type_of_notification == 'post_like' || notification.type_of_notification == 'post_comment') {
                        this.$router.push({name: 'postview', params: {id: notification.post_id}})
                    } else {
                        this.$router.push({name: 'friends', params: {id: notification.created_for_id}})
                    }
                })
                .catch(error => {
                    console.log('Error: ', error)
                })
            

        }
    }
}
</script>
