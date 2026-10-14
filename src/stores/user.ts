import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { User } from '@/types'
import usersData from '@/mock/users.json'

export const useUserStore = defineStore('user', () => {
  // state
  const token = ref(localStorage.getItem('token') || '')
  const username = ref(localStorage.getItem('username') || '')
  const users = ref<User[]>([])

  // action
  const loadUsers = async () => {
    users.value = usersData as User[]
  }
  loadUsers()
  const userById = (id: number) => users.value.find((u) => u.id === id)

  const setToken = (t: string, name: string) => {
    token.value = t
    username.value = name
    localStorage.setItem('token', t)
    localStorage.setItem('username', name)
  }

  const removeToken = () => {
    token.value = ''
    username.value = ''
    localStorage.removeItem('token')
    localStorage.removeItem('username')
  }

  // getter
  // 获取当前登录用户的id
  const currentId = computed(() => users.value.find((u) => u.username === username.value)?.id)

  return { token, username, users, loadUsers, userById, setToken, removeToken, currentId }
})
