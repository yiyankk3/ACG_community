import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Spot } from '@/types'
import request from '@/utils/request'

export const useSpotStore = defineStore('spot', () => {
  const spotList = ref<Spot[]>([])
  let loaded = false

  const ensureLoaded = async () => {
    if (loaded) return
    spotList.value = await request<never, Spot[]>('/spot')
    loaded = true
  }
  return { spotList, ensureLoaded }
})
