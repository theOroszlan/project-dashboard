import Announcement from "../ui/Announcement";

function AnnouncementsSection({ title = "Announcements", announcements = [] }) {
  return (
    <section className="announcements">
      <h2>{title}</h2>
      <div className="announcements-wrapper">
        {announcements.map((announcement) => {
          return (
            <Announcement key={announcement.id} announcement={announcement} />
          );
        })}
      </div>
    </section>
  );
}

export default AnnouncementsSection;
