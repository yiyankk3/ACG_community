// 点赞状态:作品详情页下附帖子+帖子详情页 PostCard+PostDetail ; 作品评论 CommentCard
// 关注状态：作品详情页 PostCard

import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useUserStore } from './user'

export const useInteractionStore = defineStore('interaction', () => {
  const userStore = useUserStore() //获取登录的用户名

  const likePostId = ref<number[]>() //当前用户点赞过的帖子id
  const likeCommentId = ref<string[]>() //当前用户点赞过的“帖子-评论id”
  const followId = ref<number[]>() //当前用户关注的作品
  const spotId = ref<number[]>() //当前用户收藏的地点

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
    if (!likePostId.value) return false //空值保护
    return likePostId.value.includes(id)
  }
  // 切换帖子点赞状态：点赞/取消点赞
  const togglePostLike = (id: number) => {
    if (!likePostId.value) return

    const i = likePostId.value.indexOf(id)
    i > -1 ? likePostId.value.splice(i, 1) : likePostId.value.push(id)
    // 更新状态
    saveAll()
  }

  //评论用户是否点赞过
  const isCommentLiked = (key: string): boolean => {
    if (!likeCommentId.value) return false //空值保护
    return likeCommentId.value?.includes(key)
  }
  //切换评论点赞状态:点赞/取消点赞
  const toggleCommentLike = (key: string) => {
    if (!likeCommentId.value) return //空值保护

    const i = likeCommentId.value.indexOf(key)
    i > -1 ? likeCommentId.value.splice(i, 1) : likeCommentId.value.push(key)
    // 更新状态
    saveAll()
  }

  // 用户是否关注作品
  const isFollowed = (aid: number): boolean => {
    if (!followId.value) return false
    return followId.value.includes(aid)
  }
  // 切换用户关注状态：关注/取消关注
  const toggleFollow = (aid: number) => {
    if (!followId.value) return
    const i = followId.value.indexOf(aid)
    i > -1 ? followId.value.splice(i, 1) : followId.value.push(aid)
    // 更新状态
    saveAll()
  }

  //用户是否收藏地址
  const isCollected = (sid: number): boolean => {
    if (!spotId.value) return false
    return spotId.value.includes(sid)
  }
  //切换用户收藏状态
  const toggleCollect = (sid: number) => {
    if (!spotId.value) return
    const i = spotId.value.indexOf(sid)
    i > -1 ? spotId.value.splice(i, 1) : spotId.value.push(sid)
    saveAll()
  }

  return {
    followId,
    spotId,
    loadAll,
    isPostLiked,
    togglePostLike,
    isCommentLiked,
    toggleCommentLike,
    isFollowed,
    toggleFollow,
    isCollected,
    toggleCollect,
  }
})
