import { useState, useEffect } from "react"
import axios from "axios"

function Feedback() {
    const [posts, setPosts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    async function fetchPosts() {
        try {
            const res = await axios.get("http://localhost:5500/fetch")
            console.log("data received:", res.data)  // check browser console
            setPosts(res.data)
        } catch (err) {
            console.log("full error:", err)  // check browser console for exact error
            setError("Could not load posts")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchPosts()
    }, [])

    if (loading) {
        return <p>Loading posts...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    if (posts.length === 0) {
        return <p>No posts yet!</p>
    }

    return (
        <section className="feedback">
            <h2>Community Posts</h2>

            <div className="posts-grid">
                {posts.map((item) => (
                    <div className="post-card" key={item._id}>

                        {/* show image if it exists */}
                        {item.image && (
                            <img
                                src={`http://localhost:5500/${item.image}`}
                                alt="post"
                                className="post-image"
                            />
                        )}

                        {/* show text if it exists */}
                        {item.post && (
                            <p className="post-text">{item.post}</p>
                        )}

                    </div>
                ))}
            </div>
        </section>
    )
}

export default Feedback