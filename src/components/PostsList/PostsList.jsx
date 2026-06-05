import { useState } from "react";
import { UsePosts } from "../../hooks/usePosts";
import Loader from "../../shared/ui/Loader/Loader";


const PostsList = () => {
    const [title, setTitle] = useState('')
    const [body, setBody] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)
    const { posts, isLoading, addPost, deletePost } = UsePosts()


    const handleCreatePost = async (e) => {
        e.preventDefault()

        if (!title.trim() || !body.trim()) {
            alert('Заполните все поля')
            return;
        }

        setIsSubmitting(true);

        await addPost({
            title,
            body,
        })

        setTitle('');
        setBody('');
        alert('Пост создан')

        setIsSubmitting(false);
    }
    if (isLoading) {
        return <Loader />
    }

    return (
        <>
            <form onSubmit={handleCreatePost}>

                <label htmlFor="title">
                    Заголовок
                </label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Введите заголовок"
                />

                <label htmlFor="body">
                    Текст поста
                </label>
                <textarea
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Введите текст"
                />
                <button type="submit" disabled={isSubmitting}>
                    Создать пост
                </button>
            </form>

            {
                posts.map((post) => {
                    return <div key={post.id}>
                        <h3>{post.title}</h3>
                        <p>{post.body}</p>
                        <button onClick={() => deletePost(post.id)}>
                            Удалить
                        </button>
                    </div>
                })
            }
        </>
    )
}

export default PostsList