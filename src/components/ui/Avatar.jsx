function Avatar({ src = "", alt = "", className = "" }) {
  return <img src={src} alt={alt} className={`avatar ${className}`} />;
}

export default Avatar;
