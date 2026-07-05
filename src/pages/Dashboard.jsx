import { useState } from "react";

import Header from "../components/layout/Header";
import ProjectSection from "../components/layout/ProjectsSection";
import AnnouncementsSection from "../components/layout/AnnouncementsSection";
import TrendingSection from "../components/layout/TrendingSection";

import user from "../data/user";
import projects from "../data/projects";
import announcements from "../data/announcements";
import trendingProjects from "../data/trendingProjects";

function Dashboard() {
  const [query, setQuery] = useState("");

  const projectsToDisplay =
    query.trim() === ""
      ? projects
      : projects.filter((project) =>
          project.title.toLowerCase().includes(query.trim().toLowerCase()),
        );

  return (
    <>
      <Header user={user} query={query} setQuery={setQuery} />
      <main>
        <ProjectSection projects={projectsToDisplay} />
        <AnnouncementsSection announcements={announcements} />
        <TrendingSection trendingProjects={trendingProjects} />
      </main>
    </>
  );
}

export default Dashboard;
