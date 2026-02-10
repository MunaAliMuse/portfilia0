// Linkiyada frontend – backend ka saar
const GITHUB_BASE = 'https://github.com/MunaAliMuse';

const PROJECTS = [
  { id: 1, title: 'Tenant Management System', description: 'React Dashboard with CRUD, payments, Google Auth.', tech: ['React', 'Node.js', 'MongoDB'], github: GITHUB_BASE, demo: '' },
  { id: 2, title: 'Apartment Management System', description: 'Admin panel, tenant checkout, PDF receipts.', tech: ['React', 'Express', 'MongoDB'], github: GITHUB_BASE, demo: '' },
  { id: 3, title: 'Payment System', description: 'Voucher upload, reports, transaction history.', tech: ['React', 'Node.js', 'MongoDB'], github: GITHUB_BASE, demo: '' },
  { id: 4, title: 'E-commerce Website', description: 'E-commerce web project. Live on Vercel.', tech: ['React', 'v0'], github: GITHUB_BASE, demo: 'https://e-commerc-wepsite-646te3vpg-muna-ali-muses-projects.vercel.app/' },
  { id: 5, title: 'Another Project', description: 'Web app project built with v0 by Vercel.', tech: ['React', 'v0'], github: GITHUB_BASE, demo: 'https://v0.app/chat/muna-ali-muse-another-project-ULRBypofeRT' },
];

export default function Projects() {
  return (
    <section id="projects" className="port-section">
      <div className="port-max">
        <h2 className="port-section-title">Projects</h2>
        <div className="port-section-line" />
        <div className="port-projects-grid">
          {PROJECTS.map((project) => (
            <article key={project.id} className="port-card">
              <h3 className="port-card-title">{project.title}</h3>
              <p className="port-card-desc">{project.description}</p>
              <div className="port-card-tech">
                {(project.tech || []).map((t) => (
                  <span key={t} className="port-tag">{t}</span>
                ))}
              </div>
              <div className="port-card-links">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="port-card-link">
                  View on GitHub
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="port-card-link">
                    Live Demo →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
