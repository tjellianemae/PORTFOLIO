function About() {
    return (
        <main>
            <h1>About me</h1>
            <div className="card intro">
                <p>
                    A good day! I am Jelliane Mae, a 3rd year BSIT student at Cebu
                    Technological University. I'm aiming to become a professional UI/UX
                    designer, and I also want to learn more beyond the design side.
                </p>
                <p>
                    What I enjoy most is taking an idea and shaping it into something
                    people can understand and use, like a mental health tracker, a
                    hiking app, or a bookstore system. Right now, I'm learning React
                    and TypeScript by building this portfolio.
                </p>
            </div>

            <h2>Skills</h2>
            <div className="grid">
                <div className="card">
                    <h3>Design</h3>
                    <p>Figma, wireframing, prototyping</p>
                </div>
                <div className="card">
                    <h3>Creative</h3>
                    <p>Drawing, story writing</p>
                </div>
                <div className="card">
                    <h3>Web</h3>
                    <p>HTML, CSS, WordPress, Elementor, PHP, MySQL</p>
                </div>
            </div>

            <div className="two-col">
                <div>
                    <h2>What I'm working toward</h2>
                    <div className="card">
                        <p>
                            I want to grow as a UI/UX designer while building skills in
                            other areas of IT, so I can understand how a product works
                            from design to development. I'd also love to be involved in
                            making games, since they bring together design, art, and
                            storytelling.
                        </p>
                    </div>
                </div>
                <div>
                    <h2>Outside of school</h2>
                    <div className="card">
                        <p>
                            I like reading, playing games, listening to music, expanding my general knowledge, and watching anime. I
                            especially enjoy puzzle games, because I like figuring things
                            out step by step. I also draw and write stories.
                        </p>
                    </div>
                </div>
            </div>
        </main>
    );
}

export default About;