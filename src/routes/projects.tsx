import { createFileRoute } from "@tanstack/react-router";
import Section from "../components/Section";
import ProjectCard from "../components/ProjectCard";

export const Route = createFileRoute("/projects")({
  component: ProjectsPage,
});

function ProjectsPage() {
  return (
    <Section id="projects" title="Projects">
      <div className="grid md:grid-cols-2 gap-6">
        <ProjectCard
          title="WildernessBookings Safaris Sites"
          description="Wilderness Bookings is a listings platform. We specialise in targeted safari destinations allowing properties and safari operators to display their products to targeted audience."
          demo="https://maasaimara.com/"
          git="https://github.com/kibebe"
          live
        />
        <ProjectCard
          title="SokoMvumo Prediction Market"
          description="Soko Mvumo is a decentralized prediction market platform built for East Africa—with a strong focus on Kenyan politics, current events, and real-world outcomes—where users buy and sell outcome shares.
It runs on the Stellar blockchain using Soroban smart contracts for settlements and low fees, and also supports local mobile money integrations like Safaricom's M-Pesa"
          git="https://github.com/kibebe"
          demo="https://sokomvumo.com/"
          live
        />
        <ProjectCard
          title="Remi's Perfumes"
          description="An intuitive system for small businesses to track and manage inventory."
          git="https://github.com/lenniezelk/remysperfumes"
          demo="https://remisperfumes.com/"
        />
        <ProjectCard
          title="API Explorer"
          description="Frontend interface for API testing and visualization."
        />
      </div>
    </Section>
  );
}
