import { useState } from "react";

import Header from "../components/layout/Header";
import ProjectSection from "../components/layout/ProjectsSection";
import AnnouncementsSection from "../components/layout/AnnouncementsSection";
import TrendingSection from "../components/layout/TrendingSection";
import SideBar from "../components/layout/SideBar";

import user from "../data/user";
import projects from "../data/projects";
import announcements from "../data/announcements";
import trendingProjects from "../data/trendingProjects";

function Dashboard() {
  const [query, setQuery] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const projectsToDisplay =
    query.trim() === ""
      ? projects
      : projects.filter((project) =>
          project.title.toLowerCase().includes(query.trim().toLowerCase()),
        );

  return (
    <>
      <SideBar />
      <Header
        user={user}
        query={query}
        setQuery={setQuery}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
      />
      <main>
        <ProjectSection projects={projectsToDisplay} />
        <AnnouncementsSection announcements={announcements} />
        <TrendingSection trendingProjects={trendingProjects} />
      </main>
    </>
  );
}

export default Dashboard;
