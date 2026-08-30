// 帖子点赞逻辑（组合式函数）：PostCard+PostDetail

import { computed } from 'vue'
import { useLikeStore } from '@/stores/like'
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'

export function usePostLike(postId: number, count: number) {
  const likeStore = useLikeStore()
  const userStore = useUserStore()
  const router = useRouter()

  const isLiked = computed(() => likeStore.isPostLiked(postId)) // 是否赞过
  const likeCount = computed(() => count + (isLiked.value ? 1 : 0)) // 赞数
  // @click
  const SwitchGood = () => {
    // 未登录路由跳转
    if (!userStore.username) {
      router.push('/login')
      return
    }
    likeStore.switchPostLike(postId)
  }

  return { isLiked, likeCount, SwitchGood }
}
