const GITHUB_URL = 'https://github.com/MunaAliMuse';
const CV_URL = '/cv.pdf';

export default function Hero({ profile }) {
  const name = profile?.name || 'Muna Ali Muuse';
  const title = profile?.title || 'Full Stack Developer (MERN)';
  const bio = profile?.bio || 'MERN Stack (MongoDB, Express, React, Node.js) & Tailwind CSS. Building modern web applications.';

  return (
    <section id="hero" className="port-hero">
      <div className="port-max-sm">
        <p className="port-hero-label">Professional Full Stack Developer</p>
        <h1 className="port-hero-title">{name}</h1>
        <p className="port-hero-subtitle">{title}</p>
        <p className="port-hero-bio">{bio}</p>
        <div className="port-hero-btns">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="port-btn-primary">GitHub</a>
          <a href={CV_URL} download className="port-btn-secondary">Download CV</a>
        </div>
      </div>
    </section>
  );
}
