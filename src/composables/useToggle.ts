// 点赞状态:作品详情页下附帖子+帖子详情页 PostCard+PostDetail ; 作品评论 CommentCard
// 关注状态：作品详情页 PostCard

import { useUserStore } from '@/stores/user'
import { computed } from 'vue'
import { useRouter } from 'vue-router'

export function useToggle<T>(
  key: T,
  baseCount: number,
  api: { isActive: (key: T) => boolean; toggle: (key: T) => void },
) {
  const userStore = useUserStore()
  const router = useRouter()

  const isActive = computed(() => api.isActive(key))
  const count = computed(() => baseCount + (isActive.value ? 1 : 0))
  const handleToggle = () => {
    if (!userStore.username) {
      router.push('/login')
      return
    }
    api.toggle(key)
  }
  return { isActive, count, toggle: handleToggle }
}
