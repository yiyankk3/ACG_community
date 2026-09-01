export interface Comment {
  id: number
  author: string
  content: string
  likes: number
}

export interface Post {
  id: number
  title: string
  content: string
  animeId: number
  author: string
  likes: number
  comments: Comment[]
}

export interface Anime {
  id: number
  title: string
  cover: string
  tags: string[]
  desc: string
  character: string[]
  followCount: number
  spotsID: number
}

export interface Spot {
  id: number
  name: string
  animeId: string
  desc: string
  image: string
  collected: number
}
