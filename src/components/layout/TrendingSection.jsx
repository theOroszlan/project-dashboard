import TrendingProject from "../ui/TrendingProject";

function TrendingSection({ title = "Trending", trendingProjects = [] }) {
  return (
    <section className="trending">
      <h2>{title}</h2>
      <div className="trending-wrapper">
        {trendingProjects.map((trendingProject) => {
          return (
            <TrendingProject
              key={trendingProject.id}
              trendingProject={trendingProject}
            />
          );
        })}
      </div>
    </section>
  );
}

export default TrendingSection;
