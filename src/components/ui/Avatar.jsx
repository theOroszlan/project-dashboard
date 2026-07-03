function Avatar({ src, alt = "", className = "" }) {
  if (!src) return;

  return <img src={src} alt={alt} className={`avatar ${className}`} />;
}

export default Avatar;
