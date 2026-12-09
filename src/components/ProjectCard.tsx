import { useState } from "react";

type ProjectCardProps = {
    title: string;
    description: string;
    tech: string;
};

function ProjectCard({ title, description, tech }: ProjectCardProps) {
    const [likes, setLikes] = useState(0);

    return (
        <div className="card">
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="card-footer">
                <small>{tech}</small>
                <button className="like-btn" onClick={() => setLikes(likes + 1)}>
                    💖 {likes}
                </button>
            </div>
        </div>
    );
}

export default ProjectCard;