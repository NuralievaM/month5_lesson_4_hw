import { useEffect, useState } from "react";
import { getAllPosts, createPost } from "../api/posts.api";

export const UsePosts = () => {
    const [posts, setPosts] = useState([])
    const [isLoading, setIsLoading] = useState(false)

    useEffect(() => {
        setIsLoading(true)
        const getPosts = async () => {
            const data = await getAllPosts()
            setPosts(data)

            setIsLoading(false)
        }

        getPosts()
    }, [])

    const addPost = async (postData) => {
        const newPost = await createPost(postData)
        setPosts((prevPosts) => [...prevPosts, newPost])
    }
    const deletePost = (id) => {
        setPosts((prevPosts) =>
            prevPosts.filter((post) => post.id !== id)
        );
    };
    return { posts, isLoading, addPost, deletePost }
}