import ProfileView from '@/views/ProfileView.vue'
import FeedView from '@/views/FeedView.vue'
import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'

import SearchView from '@/views/SearchView.vue'
import SignupView from '@/views/SignupView.vue'
import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores/user'
import FriendsView from '@/views/FriendsView.vue'
import PostView from '@/views/PostView.vue'
import ChatView from '@/views/ChatView.vue'
import TrendView from '@/views/TrendView.vue'

import ProfileEditView from '@/views/ProfileEditView.vue'
import PasswordEditView from '@/views/PasswordEditView.vue'
import NotificationsView from '@/views/NotificationsView.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {path: '/',
      name: 'home',
      component: HomeView
    },
    {path: '/signup',
      name: 'signup',
      component: SignupView
    },
    {path: '/login',
      name: 'login',
      component: LoginView
    },
    {path: '/profile/:id',
      name: 'profile',
      component: ProfileView
    },
    {path: '/profile/edit',
      name: 'profileedit',
      component: ProfileEditView
    },
    {path: '/profile/edit/password',
      name: 'passwordedit',
      component: PasswordEditView
    },
    {path: '/feed',
      name: 'feed',
      component: FeedView
    },
    {path: '/search',
      name: 'search',
      component: SearchView
    },
    {path: '/chat',
      name: 'chat',
      component: ChatView
    },
    {path: '/notifications',
      name: 'notifications',
      component: NotificationsView
    },
    
    {path: '/profile/:id/friends',
      name: 'friends',
      component: FriendsView
    },
    {path: '/:id',
      name: 'postview',
      component: PostView
    },
    {path: '/trends/:id',
      name: 'trendview',
      component: TrendView
    },
  ],
})


router.beforeEach((to, from, next) => {
  const userStore = useUserStore()

  if (!userStore.user.access && to.meta.requiresAuth) {
    next('/login')
  } else {
    next()
  }
})

export default router
