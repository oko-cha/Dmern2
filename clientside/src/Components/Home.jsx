import { Link } from "react-router-dom"

function Home() {
    return (
        <section className="homee">

            <h1>Welcome to the Home Page</h1>

            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Veritatis natus
            recusandae perferendis impedit, itaque ea doloremque adipisci blanditiis labore
            alias quis dolorum minima libero consequuntur.</p>

            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Perspiciatis quis
            odio dolorem architecto iusto placeat tempora voluptas aliquam sequi.</p>

            <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Perspiciatis quis
            odio dolorem architecto iusto placeat tempora voluptas aliquam sequi.</p>

            <div className="home-btns">
                {/* ✅ FIX — was /Feedback (capital F), React Router paths are case-sensitive */}
                <Link to="/feedback" className="btn-homee">View Posts</Link>

                {/* Extra helpful link to create a post */}
                <Link to="/register" className="btn-homee btn-secondary">Create Post</Link>
            </div>

        </section>
    )
}

export default Home