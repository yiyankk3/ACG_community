import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', () => {
  // state
  const token = ref(localStorage.getItem('token') || '')

  // action
  const SetToken = (t: string) => {
    token.value = t
    localStorage.setItem('token', t)
  }

  const LogOut = () => {
    token.value = ''
    localStorage.removeItem('token')
  }

  // getter
  return { token, SetToken, LogOut }
})
