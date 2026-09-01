import { defineStore } from 'pinia'
import { useUserStore } from './user'
import { ref } from 'vue'
import type { Post, Comment } from '@/types/index'

export const usePostStore = defineStore('post', () => {
  const userStore = useUserStore()
  //  用户发布的帖子
  const userPost = ref<Post[]>([])
  // 用户发布的评论{postId:comment[]}：字典
  const userComment = ref<Record<number, Comment[]>>({})

  const loadAll = () => {
    const name = userStore.username
    userPost.value = JSON.parse(localStorage.getItem(`userPost_${name}`) || '[]')
    userComment.value = JSON.parse(localStorage.getItem(`userComment_${name}`) || '{}')
  }
  const addPost = (post: Post) => {
    userPost.value.unshift(post)
    localStorage.setItem(`userPost_${userStore.username}`, JSON.stringify(userPost.value))
  }
  const addComment = (pid: number, comment: Comment) => {
    if (!userComment.value[pid]) userComment.value[pid] = []
    userComment.value[pid].push(comment)
    localStorage.setItem(`userComment_${userStore.username}`, JSON.stringify(userComment.value))
  }

  return { userPost, userComment, loadAll, addPost, addComment }
})
