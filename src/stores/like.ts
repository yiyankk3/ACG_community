// 作品详情页下附帖子+帖子详情页：点赞状态
import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useUserStore } from './user'

export const useLikeStore = defineStore('like', () => {
  const userStore = useUserStore() //获取登录的用户名

  const likePostId = ref<number[]>() //当前用户点赞过的帖子id
  const likeCommentId = ref<string[]>() //当前用户点赞过的“帖子-评论id”

  // 加载当前用户的点赞状况
  const loadLike = () => {
    const name = userStore.username
    likePostId.value = JSON.parse(localStorage.getItem(`likePostId_${name}`) || '[]')
    likeCommentId.value = JSON.parse(localStorage.getItem(`likeCommentId_${name}`) || '[]')
  }

  // 每次点赞/取消点赞的状况写入localStorage
  const saveLike = () => {
    const name = userStore.username
    localStorage.setItem(`likePostId_${name}`, JSON.stringify(likePostId.value))
    localStorage.setItem(`likeCommentId_${name}`, JSON.stringify(likeCommentId.value))
  }

  // 帖子用户是否点赞过
  const isPostLiked = (id: number) => {
    if (!likePostId.value) return //空值保护
    return likePostId.value.includes(id)
  }
  // 切换帖子点赞状态：点赞/取消点赞
  const switchPostLike = (id: number) => {
    if (!likePostId.value) return

    const i = likePostId.value.indexOf(id)
    i > -1 ? likePostId.value.splice(i, 1) : likePostId.value.push(id)
    // 更新状态
    saveLike()
  }

  //评论用户是否点赞过
  const isCommentLiked = (pid: number, cid: number) => {
    if (!likeCommentId.value) return //空值保护
    return likeCommentId.value?.includes(`${pid}_${cid}`)
  }
  //切换评论点赞状态:点赞/取消点赞
  const switchCommentLike = (pid: number, cid: number) => {
    if (!likeCommentId.value) return //空值保护

    const key = `${pid}_${cid}`
    const i = likeCommentId.value.indexOf(key)
    i > -1 ? likeCommentId.value.splice(i, 1) : likeCommentId.value.push(key)
    // 更新状态
    saveLike()
  }
  return {
    loadLike,
    isPostLiked,
    switchPostLike,
    isCommentLiked,
    switchCommentLike,
  }
})
