import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { User } from '@/types'

export const useUserStore = defineStore('user', () => {
  // state
  const token = ref(localStorage.getItem('token') || '')
  const username = ref(localStorage.getItem('username') || '')
  const currentUser = ref<User | null>(JSON.parse(localStorage.getItem('user') || 'null'))

  // action
  const setLogin = (t: string, user: User) => {
    token.value = t
    username.value = user.username
    currentUser.value = user
    localStorage.setItem('token', t)
    localStorage.setItem('username', user.username)
    localStorage.setItem('user', JSON.stringify(user))
  }

  const removeToken = () => {
    token.value = ''
    username.value = ''
    currentUser.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    localStorage.removeItem('user')
  }

  // getter

  return {
    token,
    username,
    currentUser,
    setLogin,
    removeToken,
  }
})
