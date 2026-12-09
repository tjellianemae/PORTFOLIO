import { Link } from "react-router-dom";

function Home() {
    return (
        <main>
            <div className="hero">
                <p>Hello, I am</p>
                <h1>Jelliane Mae T. Tuyogon</h1>
                <h2>Aspiring UI/UX Designer</h2>
                <p>
                    I love designing interfaces that are simple, clear, and easy to use.
                    I design in Figma and I'm learning how to bring designs to life with
                    code.
                </p>
                <div className="buttons">
                    <Link to="/projects" className="btn">View my projects</Link>
                </div>
            </div>

            <h2>What I Do</h2>
            <div className="do-list">
                <div className="card">
                    <h3>Design</h3>
                    <p>App and website interfaces in Figma, from sketches to mockups.</p>
                </div>
                <div className="card">
                    <h3>Build</h3>
                    <p>Websites with WordPress, Elementor, HTML, and CSS.</p>
                </div>
                <div className="card">
                    <h3>Create</h3>
                    <p>Drawing and story writing.</p>
                </div>
            </div>
        </main>
    );
}

export default Home;