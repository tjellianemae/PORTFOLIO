import ProjectCard from "../components/ProjectCard";

function Projects() {
    return(
        <main>
            <h1>Projects</h1>

            <ProjectCard 
            title="Mindbuddy: Mental Health Tracker"
            description="A prototype for a mental health app that helps users keep track of their medications, appointment reminders, and current status. 
            Designed in three levels: sketch, wireframe, and mockup."
            tech="Created with: Figma"/>

            <ProjectCard 
            title="PathLog: Hiking Log Tracker"
            description="A prototype of a hiking app landing page where users can discover trails, track their progress, and connect with other hikers. 
            Includes a featured trails section, community stats, and a call to action."
            tech="Created with: Figma"/>

            <ProjectCard 
            title="Bookstore POS System"
            description="A group project: a point-of-sale system for a bookstore that handles book sales and transactions. 
            I worked with the other member for the interface."
            tech="Created with: PHP, HTML, CSS, MySQL"/>
        </main>
    );
}

export default Projects;