import { createFileRoute, Link } from "@tanstack/react-router";
import Section from "../components/Section";
import ProjectCard from "../components/ProjectCard";

export const Route = createFileRoute("/")({
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Section id="about" title="About Me">
        <div className="grid items-center gap-8 md:grid-cols-[auto_1fr]">
          <img
            src="/assets/Kibebe-Samuel-Ciira.jpg"
            alt="Ciira Kibebe"
            className="mx-auto h-40 w-40 rounded-full object-cover shadow-lg ring-4 ring-blue-100 dark:ring-gray-700 md:mx-0 md:h-52 md:w-52"
          />
          <p className="text-lg leading-relaxed">
            I’m <strong>Ciira Kibebe</strong>, a results-driven Senior
            Full-Stack & Systems Engineer with 10+ years of experience
            architecting and delivering high-performance web applications,
            scalable distributed backends, and multi-tenant platforms across
            travel, fintech, and agri-finance. Proven record in technical
            product ownership, infrastructure automation (Terraform, Docker,
            CI/CD), and modernizing front ends to drive organic search
            visibility and conversion. Experienced in integrating LLMs/AI data
            pipelines, implementing resilient microservices, and orchestrating
            cloud infrastructure across DigitalOcean and GCP.
          </p>
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 text-lg">
          {/* Languages & Frontend */}
          <li>TypeScript / JavaScript</li>
          <li>React / TanStack Router</li>
          <li>Tailwind CSS</li>

          {/* Backend */}
          <li>Spring Boot / Kotlin</li>
          <li>Django / Python</li>
          <li>REST & Event-Driven APIs</li>

          {/* Cloud & DevOps */}
          <li>Docker / Kubernetes</li>
          <li>GCP (GKE, Cloud Run, Pub/Sub)</li>
          <li>Bitbucket Pipelines (CI/CD)</li>

          {/* Databases */}
          <li>PostgreSQL</li>
          <li>Redis</li>
          <li>Cloud SQL</li>
        </ul>
      </Section>

      <Section id="resume" title="Resume & Cover Letter">
        <div className="space-y-6 text-lg">
          <p className="text-gray-700 dark:text-gray-300">
            You can download my most up-to-date resume and cover letter below.
            These documents highlight my experience across cloud-native
            engineering, backend & frontend development, and deployment
            pipelines on GCP.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Resume */}
            <div className="flex flex-col p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-3">Resume</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                A concise overview of my technical experience, cloud projects,
                and engineering background.
              </p>
              <div className="mt-auto flex gap-3">
                <a
                  href="/assets/CiiraKibebe-Resume.pdf"
                  target="_blank"
                  className="px-4 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  View Resume
                </a>
                <a
                  href="/assets/CiiraKibebe-Resume.pdf"
                  download
                  className="px-4 py-2 rounded-xl border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                >
                  Download
                </a>
              </div>
            </div>

            {/* Cover Letter */}
            <div className="flex flex-col p-6 rounded-2xl bg-white dark:bg-gray-800 shadow-md hover:shadow-lg transition-shadow duration-300">
              <h3 className="text-xl font-semibold mb-3">Cover Letter</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                A personalized cover letter tailored to highlight my strengths,
                values, and engineering approach.
              </p>
              <div className="mt-auto flex gap-3">
                <a
                  href="/assets/CiiraKibebe-CoverLetter.pdf"
                  target="_blank"
                  className="px-4 py-2 rounded-xl bg-green-600 text-white hover:bg-green-700 transition"
                >
                  View Letter
                </a>
                <a
                  href="/assets/CiiraKibebe-CoverLetter.pdf"
                  download
                  className="px-4 py-2 rounded-xl border border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition"
                >
                  Download
                </a>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section id="featured" title="Featured Projects">
        <div className="grid md:grid-cols-2 gap-6">
          <ProjectCard
            title="WildernessBookings Safaris Sites"
            description="Wilderness Bookings is a listings platform. We specialise in targeted safari destinations allowing properties and safari operators to display their products to targeted audience."
            demo="https://maasaimara.com/"
            git="https://github.com/kibebe"
            live
            featured
          />
          <ProjectCard
            title="SokoMvumo Prediction Market"
            description="Soko Mvumo is a decentralized prediction market platform built for East Africa—with a strong focus on Kenyan politics, current events, and real-world outcomes—where users buy and sell outcome shares.
          It runs on the Stellar blockchain using Soroban smart contracts for settlements and low fees, and also supports local mobile money integrations like Safaricom's M-Pesa"
            git="https://github.com/kibebe"
            demo="https://sokomvumo.com/"
            live
            featured
          />
          <ProjectCard
            title="Remi's Perfumes"
            description="An intuitive system for small businesses to track and manage inventory."
            git="https://github.com/lenniezelk/remysperfumes"
            demo="https://remisperfumes.com/"
            featured
          />
        </div>
        <Link
          to="/projects"
          className="inline-block mt-6 text-blue-600 hover:underline"
        >
          View all projects →
        </Link>
      </Section>
    </>
  );
}
