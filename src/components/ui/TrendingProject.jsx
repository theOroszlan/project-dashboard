import Avatar from "./Avatar.jsx";

function TrendingProject({ trendingProject }) {
  const { image, developer, project } = trendingProject;

  return (
    <div className="trending-project">
      <Avatar src={image} />
      <div className="trending-project-info">
        <h3>{developer}</h3>
        <p>{project}</p>
      </div>
    </div>
  );
}

export default TrendingProject;
