import axios from "axios"

const api = axios.create({
    baseURL: 'https://dummyjson.com'
})

export const getAllPosts=async()=>{
    const response=await api.get('/posts')
    return response.data.posts
}

export const createPost=async(postData)=>{
    console.log('Отправляем:', postData);
    const response=await api.post('/posts/add', {...postData, userId: 1})
    return response.data
}

