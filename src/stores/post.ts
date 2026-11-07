import { defineStore } from 'pinia'
import { useUserStore } from './user'
import { ref } from 'vue'
import type { Post, Comment } from '@/types/index'
import request from '@/utils/request'

export const usePostStore = defineStore('post', () => {
  const userStore = useUserStore()
  // 所有帖子
  const allPostList = ref<Post[]>([])
  // 当前用户的所有帖子
  const myPostList = ref<Post[]>([])
  // 存anime下帖子
  const postList = ref<Post[]>([])
  // 存帖子详情
  const currentPost = ref<Post | null>(null)
  // 用户发布的评论{postId:comment[]}：字典
  const userComment = ref<Record<number, Comment[]>>({})

  const loadPosts = async () => {
    allPostList.value = await request.get<never, Post[]>(`/post`)
  }

  const getMyPosts = async () => {
    if (!userStore.token) {
      myPostList.value = []
      return
    }
    myPostList.value = await request.get<never, Post[]>(`/post/mine`)
  }

  // 获取当前animeId对应模块的帖子
  const fetchPosts = async (animeId: number) => {
    // never:无需值，get<T = any, R = AxiosResponse<T>>(url) T是相应data的类型，R是方法return的类型
    // axios默认是返回Promise<AxiosResponse<T>>
    // 但request中实际返回了response.data，所以需要显式指定类型R
    postList.value = await request.get<never, Post[]>(`/post/anime/${animeId}`)
  }

  // 获取帖子详情
  const fetchPostDetail = async (id: number) => {
    currentPost.value = await request.get<never, Post>(`/post/${id}`)
  }

  // 发帖
  const createPost = async (payload: {
    animeId: number
    title: string
    content: string
    images?: string[]
    spotId?: number
  }) => {
    const post = await request.post<never, Post>('post', payload)
    postList.value.unshift(post)
    return post
  }

  // 发评论
  const createComment = async (postId: number, content: string) => {
    const comment = await request.post<never, Comment>(`/post/${postId}/comment`, { content })
    if (currentPost.value) {
      currentPost.value.comments ??= []
      currentPost.value?.comments.push(comment)
    }
  }

  return {
    allPostList,
    myPostList,
    postList,
    currentPost,
    fetchPosts,
    fetchPostDetail,
    createPost,
    createComment,
    loadPosts,
    getMyPosts,
  }
})
