import eyePlus from "../../assets/icons/eye-plus-outline.svg";
import starPlus from "../../assets/icons/star-plus-outline.svg";
import branch from "../../assets/icons/source-branch.svg";

function ProjectCard({ project, className = "" }) {
  const { title, description } = project;

  return (
    <div className={`project ${className}`}>
      <h2 className="project-title">{title}</h2>
      <p className="project-description">{description}</p>
      <div className="project-icons">
        <img src={starPlus} />
        <img src={eyePlus} />
        <img src={branch} />
      </div>
    </div>
  );
}

export default ProjectCard;
