export interface User {
  id: number
  username: string
  nickname: string
  avatar: string | null
  signature: string
  created_at: string
}

export interface Comment {
  id: number
  userId: number
  postId: number
  content: string
  likes: number
  commentTime: string
  user: User
  likedByMe?: boolean
}

export interface Post {
  id: number
  title: string
  content: string
  animeId: number
  userId: number
  likes: number
  likedByMe?: boolean
  postTime: string
  user: User
  comments?: Comment[]
  images?: string[] | null
  spotId?: number | null
  spot?: { id: number; name: string } | null
}

export interface Anime {
  id: number
  title: string
  cover: string
  tags: string[]
  desc: string
  character: string[]
  followCount: number
}

export interface Spot {
  id: number
  name: string
  animeId: number
  desc: string
  image: string
  collected: number
}
