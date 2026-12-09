import { PortfolioData } from '../types/portfolio';

/**
 * Generates a clean, self-contained HTML resume from the current portfolio state
 * and triggers a browser download so the "Download Resume" action always works.
 */
export function downloadGeneratedResume(data: PortfolioData): void {
  const { profile, skills, goals, projects, achievements } = data;

  const groupedSkills = {
    Programming: skills.filter((s) => s.category === 'Programming').map((s) => s.name),
    Development: skills.filter((s) => s.category === 'Development').map((s) => s.name),
    Design: skills.filter((s) => s.category === 'Design').map((s) => s.name),
    Other: skills.filter((s) => s.category === 'Other Skills').map((s) => s.name),
  };

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${profile.name} — Resume</title>
  <style>
    body { font-family: 'Segoe UI', system-ui, sans-serif; max-width: 820px; margin: 40px auto; padding: 0 24px; color: #0f172a; line-height: 1.55; }
    h1 { margin: 0 0 4px; font-size: 28px; letter-spacing: -0.02em; }
    .subtitle { color: #2563eb; font-weight: 600; margin-bottom: 8px; }
    .meta { font-size: 13px; color: #475569; margin-bottom: 24px; }
    h2 { font-size: 15px; text-transform: uppercase; letter-spacing: 0.08em; color: #0f172a; border-bottom: 2px solid #e2e8f0; padding-bottom: 4px; margin-top: 24px; }
    ul { padding-left: 18px; margin: 8px 0; }
    li { margin-bottom: 4px; }
    .note { font-size: 12px; color: #64748b; margin-top: 32px; border-top: 1px dashed #cbd5e1; padding-top: 12px; }
    @media print { body { margin: 0; } .no-print { display: none; } }
  </style>
</head>
<body>
  <h1>${profile.name}</h1>
  <div class="subtitle">${profile.subtitle}</div>
  <div class="meta">
    ${profile.institution} (${profile.educationStatus}) • ${profile.email} • GitHub: ${profile.githubUrl} • LinkedIn: ${profile.linkedinUrl}
  </div>

  <h2>Profile</h2>
  <p>${profile.description}</p>

  <h2>Education</h2>
  <p><strong>${profile.institution}</strong> — ${profile.educationStatus}<br/>
  Degree &amp; Department: ${profile.degreeDepartment} | Expected Graduation: ${profile.graduationYear}</p>

  <h2>Technical Skills</h2>
  <ul>
    <li><strong>Programming:</strong> ${groupedSkills.Programming.join(', ')}</li>
    <li><strong>Development:</strong> ${groupedSkills.Development.join(', ')}</li>
    <li><strong>Design:</strong> ${groupedSkills.Design.join(', ')}</li>
    <li><strong>Core Strengths:</strong> ${groupedSkills.Other.join(', ')}</li>
  </ul>

  <h2>Projects</h2>
  <ul>
    ${projects.map((p) => `<li><strong>${p.name}</strong> (${p.category}) — ${p.shortDescription}</li>`).join('\n    ')}
  </ul>

  <h2>Milestones &amp; Recognition</h2>
  <ul>
    ${achievements.map((a) => `<li><strong>${a.title}</strong> — ${a.organization} (${a.date})</li>`).join('\n    ')}
  </ul>

  <h2>Career Roadmap</h2>
  <ul>
    ${goals.slice(0, 6).map((g) => `<li>[${g.horizon}] ${g.title} (${g.status})</li>`).join('\n    ')}
  </ul>

  <p class="note">Generated from ${profile.name}'s Digital HQ Portfolio. Open in a browser and press Ctrl+P / Cmd+P to save as PDF.</p>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Joe_Tom_Kurialasseril_Resume.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
