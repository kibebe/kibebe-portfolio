import { createFileRoute } from "@tanstack/react-router"
import Section from "../components/Section"
import ProjectCard from "../components/ProjectCard"

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
})

function ProjectsPage() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid md:grid-cols-2 gap-6">
        <ProjectCard
          title="SMEs Inventory Management System"
          description="An intuitive system for small businesses to track and manage inventory."
          git="https://github.com/lenniezelk/remysperfumes"
          demo="https://remisperfumes.com/"
        />
        <ProjectCard
          title="Wilderness Safaris Sites"
          description="Wilderness Bookings is a listings platform. We specialise in targeted safari destinations allowing properties and safari operators to display their products to targeted audience."
          demo="https://maasaimara.com/"
          git="https://github.com/kibebe"
          live
        />
        <ProjectCard
          title="Task Tracker Dashboard"
          description="Collaborative task management system."
        />
        <ProjectCard
          title="API Explorer"
          description="Frontend interface for API testing and visualization."
        />
        <ProjectCard
          title="Finance Tracker"
          description="Lightweight personal finance dashboard."
        />
      </div>
    </Section>
  )
}
