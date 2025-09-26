import request from '../../axios-instance'
import { Cart, Post } from '../../types/common'

// 分析模組 API
export const analyticsApi = {
  // 購物車分析
  carts: {
    getCarts: async (): Promise<Cart[]> => {
      const data = await request.get('/carts') as { carts: Cart[] }
      return data.carts
    },

    getCart: async (id: number): Promise<Cart> => {
      const data = await request.get(`/carts/${id}`) as Cart
      return data
    },

    getUserCarts: async (userId: number): Promise<Cart[]> => {
      const data = await request.get(`/carts/user/${userId}`) as { carts: Cart[] }
      return data.carts
    }
  },

  // 貼文分析
  posts: {
    getPosts: async (): Promise<Post[]> => {
      const data = await request.get('/posts') as { posts: Post[] }
      return data.posts
    },

    getPost: async (id: number): Promise<Post> => {
      const data = await request.get(`/posts/${id}`) as Post
      return data
    },

    getUserPosts: async (userId: number): Promise<Post[]> => {
      const data = await request.get(`/posts/user/${userId}`) as { posts: Post[] }
      return data.posts
    }
  }
}
