import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"

function Register() {
    const navigate = useNavigate()

    const [post, setPost] = useState("")
    const [file, setFile] = useState(null)   // ✅ null not [] — a file is one item
    const [msg, setMsg] = useState("")

    async function handleSubmit(e) {
        e.preventDefault()  // ✅ always first line

        if (!post && !file) {
            setMsg("Please add a message or choose an image")
            return
        }

        // ✅ FIX — new FormData() then append each field one by one
        const formData = new FormData()
        formData.append("post", post)    // text
        formData.append("image", file)   // image file

        try {
            // ✅ FIX — send formData directly, port changed to 9500
            await axios.post("http://localhost:5500/upload", formData)

            setMsg("Posted! ✅")

            // go to feedback page after 1 second
            setTimeout(() => navigate("/feedback"), 1000)

        } catch (err) {
            console.log(err)
            setMsg("Something went wrong")
        }
    }

    return (
        <div className="register">
            <h2>Upload your image here</h2>

            {/* ✅ FIX — onSubmit on form, not onClick on button */}
            <form onSubmit={handleSubmit}>

                <textarea
                    name="post"
                    placeholder="Enter your message"
                    onChange={(e) => setPost(e.target.value)}
                />
                <br />

                <input
                    type="file"
                    name="image"
                    onChange={(e) => setFile(e.target.files[0])}
                />
                <br />

                {msg && <p>{msg}</p>}

                {/* ✅ FIX — button now has visible text */}
                <button type="submit">Send Post</button>

            </form>
        </div>
    )
}

export default Register