import { ref } from 'vue'
import { defineStore } from 'pinia'
import { useUserStore } from './user'
import request from '@/utils/request'

export const useInteractionStore = defineStore('interaction', () => {
  const userStore = useUserStore() //获取登录的用户名

  const likePostId = ref<number[]>([]) //当前用户点赞过的帖子id
  const likeCommentId = ref<string[]>([]) //当前用户点赞过的“帖子-评论id”
  const followId = ref<number[]>([]) //当前用户关注的作品（旧保留）
  const followedAnimeIds = ref<number[]>([]) //当前用户关注的作品
  const spotId = ref<number[]>([]) //当前用户收藏的地点

  // 加载当前用户相关数据
  const loadAll = () => {
    const name = userStore.username
    likePostId.value = JSON.parse(localStorage.getItem(`likePostId_${name}`) || '[]')
    likeCommentId.value = JSON.parse(localStorage.getItem(`likeCommentId_${name}`) || '[]')
    followId.value = JSON.parse(localStorage.getItem(`followId_${name}`) || '[]')
    spotId.value = JSON.parse(localStorage.getItem(`spotId_${name}`) || '[]')
  }

  // 相关数据状况写入localStorage
  const saveAll = () => {
    const name = userStore.username
    localStorage.setItem(`likePostId_${name}`, JSON.stringify(likePostId.value))
    localStorage.setItem(`likeCommentId_${name}`, JSON.stringify(likeCommentId.value))
    localStorage.setItem(`followId_${name}`, JSON.stringify(followId.value))
    localStorage.setItem(`spotId_${name}`, JSON.stringify(spotId.value))
  }

  // 帖子用户是否点赞过
  const isPostLiked = (id: number): boolean => {
    return likePostId.value.includes(id)
  }
  // 切换帖子点赞状态：点赞/取消点赞
  const togglePostLike = (id: number) => {
    const i = likePostId.value.indexOf(id)
    i > -1 ? likePostId.value.splice(i, 1) : likePostId.value.push(id)
    // 更新状态
    saveAll()
  }

  // 点赞帖子
  const likePost = async (postId: number) => {
    return await request.post<never, { liked: boolean; likes: number }>(`/post/${postId}/like`)
  }

  // 取消点赞帖子
  const unlikePost = async (postId: number) => {
    return await request.delete<never, { liked: boolean; likes: number }>(`/post/${postId}/like`)
  }

  //评论用户是否点赞过
  const isCommentLiked = (key: string): boolean => {
    return likeCommentId.value?.includes(key)
  }
  //切换评论点赞状态:点赞/取消点赞
  const toggleCommentLike = (key: string) => {
    const i = likeCommentId.value.indexOf(key)
    i > -1 ? likeCommentId.value.splice(i, 1) : likeCommentId.value.push(key)
    // 更新状态
    saveAll()
  }

  // 用户是否关注作品
  const isFollowed = (aid: number): boolean => {
    return followId.value.includes(aid)
  }
  // 切换用户关注状态：关注/取消关注
  const toggleFollow = (aid: number) => {
    const i = followId.value.indexOf(aid)
    i > -1 ? followId.value.splice(i, 1) : followId.value.push(aid)
    // 更新状态
    saveAll()
  }

  // 加载关注状态
  const loadFollows = async () => {
    const token = userStore.token
    if (!token) {
      followedAnimeIds.value = []
      return
    }
    followedAnimeIds.value = await request.get<never, number[]>('/follow/mine')
  }

  // 关注作品
  const followAnime = async (animeId: number) => {
    await request.post<never, { followed: boolean }>(`/follow/${animeId}`)
    if (!followedAnimeIds.value.includes(animeId)) followedAnimeIds.value.push(animeId)
  }

  // 取关作品
  const unfollowAnime = async (animeId: number) => {
    await request.delete<never, { followed: boolean }>(`/follow/${animeId}`)
    followedAnimeIds.value = followedAnimeIds.value.filter((id) => id !== animeId)
  }

  //用户是否收藏地址
  const isCollected = (sid: number): boolean => {
    return spotId.value.includes(sid)
  }
  //切换用户收藏状态
  const toggleCollect = (sid: number) => {
    const i = spotId.value.indexOf(sid)
    i > -1 ? spotId.value.splice(i, 1) : spotId.value.push(sid)
    saveAll()
  }

  return {
    followId,
    spotId,
    followedAnimeIds,
    loadAll,
    isPostLiked,
    togglePostLike,
    isCommentLiked,
    toggleCommentLike,
    isFollowed,
    toggleFollow,
    isCollected,
    toggleCollect,
    likePost,
    unlikePost,
    followAnime,
    unfollowAnime,
    loadFollows,
  }
})
