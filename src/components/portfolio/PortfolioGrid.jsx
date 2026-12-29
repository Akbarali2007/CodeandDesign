import PortfolioCard from "@/components/portfolio/PortfolioCard";

export default function PortfolioGrid({ projects = [] }) {
  if (!projects.length) {
    return (
      <div className="about-para-enter mt-10 rounded-xl border border-white/10 bg-[#0D1520]/60 px-6 py-12 text-center">
        <p className="text-sm text-slate-300">
          No projects found in this category.
        </p>
      </div>
    );
  }

  return (
    <section className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project, index) => (
        <PortfolioCard
          key={project._id || project.id || project.slug || index}
          project={project}
          index={index}
        />
      ))}
    </section>
  );
}