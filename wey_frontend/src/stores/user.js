import { defineStore } from "pinia";
import axios from 'axios'


export const useUserStore = defineStore('user',{
    

    state: () => ({
        user: {
            isAuthenticated: false,
            id: null,
            name: null,
            email: null,
            access: null,
            refresh: null,
            avatar: null,

        }

    }),
    actions: {
        initStore() {
            console.log('initStore')
            if (localStorage.getItem('user.access')) {
                console.log('User has access')
            this.user.access = localStorage.getItem('user.access')
            this.user.refresh = localStorage.getItem('user.refresh')
            this.user.id = localStorage.getItem('user.id')
            this.user.name = localStorage.getItem('user.name')
            this.user.email = localStorage.getItem('user.email')
            this.user.avatar = localStorage.getItem('user.avatar')

            this.user.isAuthenticated = true

            // this.refreshToken()
            if (this.access) {
                this.user.access = access
                this.user.refresh = refresh
            }

            if (this.refresh) {
                this.refreshToken()
            }

            console.log('Initialized user:', this.user)
            }
        },

        setToken(data) {
            console.log('setToken', data)

            this.user.access = data.access
            this.user.refresh = data.refresh
            this.user.isAuthenticated = true

            localStorage.setItem('user.access', data.access)
            localStorage.setItem('user.refresh', data.refresh)
        },
        removeToken() {
            console.log('removeToken')

            this.user.access = null
            this.user.refresh = null
            this.user.isAuthenticated = false

            this.user.id = null
            this.user.name = null
            this.user.email = null
            this.user.avatar = null

            localStorage.setItem('user.access', '')
            localStorage.setItem('user.refresh', '')
            localStorage.setItem('user.id', '')
            localStorage.setItem('user.name', '')
            localStorage.setItem('user.email', '')
            localStorage.setItem('user.avatar', '')
            },

        setUserInfo(user) {
            console.log('setUserInfo', user)

            this.user.id = user.id
            this.user.name = user.name
            this.user.email = user.email
            this.user.avatar = user.avatar


            localStorage.setItem('user.id', this.user.id)
            localStorage.setItem('user.name', this.user.name)
            localStorage.setItem('user.email', this.user.email)
            localStorage.setItem('user.avatar', this.user.avatar)

            console.log('User', this.user)
        },

        refreshToken() {
            axios.post('/api/refresh/', {
                refresh: this.user.refresh
                })
                .then((response) => {
                this.user.access = response.data.access
                // console.log('response', response)
                this.user.isAuthenticated = true

                localStorage.setItem('user.access', response.data.access)

                axios.defaults.headers.common["Authorization"] =
                    "Bearer " + response.data.access
                })
                .catch((error) => {
                console.log(error)
                this.removeToken()
                })
        },
        logout() {
            this.user.isAuthenticated = false
            this.user.access = null
            this.user.refresh = null
            this.user.id = null
            this.user.name = null
            this.user.email = null
            this.user.avatar = null

            localStorage.removeItem('user.access')
            localStorage.removeItem('user.refresh')
            localStorage.removeItem('user.id')
            localStorage.removeItem('user.name')
            localStorage.removeItem('user.email')
            localStorage.removeItem('user.avatar')

            delete axios.defaults.headers.common["Authorization"]
            }
        }
})

///"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzg1Nzc0Mjk1LCJpYXQiOjE3ODMxODEwMTQsImp0aSI6IjI5ZDU0ODQ3ZmI4MTQyNTE5ZjdhOWFjYmI5ZjFmYzFkIiwidXNlcl9pZCI6IjU5OTVjZTM2LTc4MzEtNDdmNy05ZGNjLTk2NjY0NjA3Y2Y5ZiJ9.tCwMfsQL1WxEXkkEI6AEvCRAwz9VqXt34M7oKeSAkeU"
///"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzg1Nzc0MzMwLCJpYXQiOjE3ODMxODEwMTQsImp0aSI6ImJmY2ViZGIyNDhjZTRiOWQ5YTNhNjdkOTEwOTZmNTczIiwidXNlcl9pZCI6IjU5OTVjZTM2LTc4MzEtNDdmNy05ZGNjLTk2NjY0NjA3Y2Y5ZiJ9.Jeg-FezRyCUhducfQxUG7xOqmPskboeh7rqp3Yp-22c"
///"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzg1Nzc0MzY0LCJpYXQiOjE3ODMxODEwMTQsImp0aSI6ImE1YjE4NmUzOGU3NTQ1OWFhNDNjYmVlNTc3OGU5YjhiIiwidXNlcl9pZCI6IjU5OTVjZTM2LTc4MzEtNDdmNy05ZGNjLTk2NjY0NjA3Y2Y5ZiJ9.lE15MNFEqV7dDXw2mzsfxJmuOV6z559CL7mwIkj0uNk"