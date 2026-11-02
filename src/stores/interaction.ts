import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useUserStore } from './user'
import request from '@/utils/request'

type LikeResult = { liked: boolean; likes: number }
type CollectResult = { collected: boolean; count: number }
type FollowResult = { followed: boolean; count: number }

export const useInteractionStore = defineStore('interaction', () => {
  const userStore = useUserStore() //获取登录的用户名

  const followedAnimeIds = ref<number[]>([]) //当前用户关注的作品
  const collectedSpotIds = ref<number[]>([]) // 当前用户收藏的地点

  // 帖子点赞
  const likePost = async (postId: number) => {
    return await request.post<never, LikeResult>(`/post/${postId}/like`)
  }
  const unlikePost = async (postId: number) => {
    return await request.delete<never, LikeResult>(`/post/${postId}/like`)
  }

  // 评论点赞
  const likeComment = async (commentId: number) => {
    return await request.post<never, LikeResult>(`/comment/${commentId}/like`)
  }
  const unlikeComment = async (commentId: number) => {
    return await request.delete<never, LikeResult>(`/comment/${commentId}/like`)
  }

  // 关注
  // 加载关注状态:anime是公开页面，没有当前用户信息，所以需要加载
  const loadFollows = async () => {
    const token = userStore.token
    if (!token) {
      followedAnimeIds.value = []
      return
    }
    followedAnimeIds.value = await request.get<never, number[]>('/follow/mine')
  }
  const followAnime = async (animeId: number) => {
    const res = await request.post<never, FollowResult>(`/follow/${animeId}`)
    if (!followedAnimeIds.value.includes(animeId)) followedAnimeIds.value.push(animeId)
    return res
  }
  const unfollowAnime = async (animeId: number) => {
    const res = await request.delete<never, FollowResult>(`/follow/${animeId}`)
    followedAnimeIds.value = followedAnimeIds.value.filter((id) => id !== animeId)
    return res
  }

  // 地点收藏
  // 加载收藏状态
  const loadCollections = async () => {
    if (!userStore.token) {
      collectedSpotIds.value = []
      return
    }
    collectedSpotIds.value = await request.get<never, number[]>('/spot/mine')
  }
  const collectSpot = async (spotId: number) => {
    const res = await request.post<never, CollectResult>(`/spot/${spotId}/collect`)
    if (!collectedSpotIds.value.includes(spotId)) collectedSpotIds.value.push(spotId)
    return res
  }
  const uncollectSpot = async (spotId: number) => {
    const res = await request.delete<never, CollectResult>(`/spot/${spotId}/collect`)
    collectedSpotIds.value = collectedSpotIds.value.filter((id) => id != spotId)
    return res
  }

  // 退出登录清空用户态
  const resetUserState = () => {
    followedAnimeIds.value = []
    collectedSpotIds.value = []
  }

  const loadAll = async () => {
    await Promise.all([loadFollows(), loadCollections()])
  }

  return {
    followedAnimeIds,
    collectedSpotIds,
    likePost,
    unlikePost,
    likeComment,
    unlikeComment,
    followAnime,
    unfollowAnime,
    loadFollows,
    collectSpot,
    uncollectSpot,
    loadCollections,
    loadAll,
    resetUserState,
  }
})
