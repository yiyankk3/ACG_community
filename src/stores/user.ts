import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { User } from '@/types'
import usersData from '@/mock/users.json'

export const useUserStore = defineStore('user', () => {
  // state
  const token = ref(localStorage.getItem('token') || '')
  const username = ref(localStorage.getItem('username') || '')
  const users = ref<User[]>([])
  const currentUser = ref<User | null>(JSON.parse(localStorage.getItem('user') || 'null'))

  // action
  // 从users.json中加载用户数据
  const loadUsers = async () => {
    users.value = usersData as User[]
  }
  loadUsers()

  const userById = (id: number) => users.value.find((u) => u.id === id)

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
  // 获取当前登录用户的id
  const currentId = computed(() => currentUser.value?.id)

  return {
    token,
    username,
    users,
    currentUser,
    loadUsers,
    userById,
    setLogin,
    removeToken,
    currentId,
  }
})
