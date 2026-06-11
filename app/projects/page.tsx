import { ProjectList } from "@/components/ProjectList";

export const metadata = {
  title: "Projects",
  description: "Research tools, learning artifacts, and experiments around markets and technology."
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-title">
        <h1>Projects</h1>
        <p>Research tools, learning artifacts, and experiments around markets and technology.</p>
      </section>
      <section className="section project-page">
        <ProjectList />
      </section>
    </>
  );
}
