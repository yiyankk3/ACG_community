import json from '@/mock/spots.json'
import type { Spot } from '@/types'

const TOTAL = 10000
const realSpots = json as Spot[]

// 构造10000条数据
const maxId = realSpots.reduce((m, s) => Math.max(m, s.id), 0)
const testSpots: Spot[] = Array.from({ length: TOTAL - realSpots.length }, (_, i) => {
  const base = realSpots[i % realSpots.length]!
  return {
    id: maxId + 1 + i,
    name: `${base.name}-${maxId + 1 + i}`,
    animeId: 9999,
    desc: base.desc,
    image: base.image,
    collected: 0,
  }
})

export const SpotList: Spot[] = [...realSpots, ...testSpots]
