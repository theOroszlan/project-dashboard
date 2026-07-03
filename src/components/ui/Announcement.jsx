function Announcement({ announcement, className = "" }) {
  const { title, description } = announcement;

  return (
    <article className={`announcement ${className}`}>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  );
}

export default Announcement;
