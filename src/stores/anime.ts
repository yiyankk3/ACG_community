import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Anime } from '@/types'
import request from '@/utils/request'

export const useAnimeStore = defineStore('anime', () => {
  const animeList = ref<Anime[]>([])
  let loaded = false

  // anime是静态目录，加载一次就足够
  const ensureLoaded = async () => {
    if (loaded) return
    animeList.value = await request.get<never, Anime[]>('/anime')
    loaded = true
  }
  const getById = (id: number) => animeList.value.find((a) => a.id === id)

  return { animeList, ensureLoaded, getById }
})
