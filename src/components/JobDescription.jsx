// Parser function to segment plain text job descriptions into professional side-header categories
const parseDescription = (text) => {
  if (!text) return [];

  const headings = [
    { key: 'aboutJob', labels: ['About the Job', 'Job Description', 'Description', 'The Role', 'Role Overview'], title: 'About the Job' },
    { key: 'requirements', labels: ['Requirements', 'Qualifications', 'Key Qualifications', 'What You Need', 'Basic Qualifications', 'Required Skills'], title: 'Requirements' },
    { key: 'responsibilities', labels: ['Responsibilities', 'Job Responsibilities', 'What You\'ll Do', 'Key Responsibilities', 'Duties'], title: 'Job Responsibilities' },
    { key: 'preferred', labels: ['Preferred Qualifications', 'Nice to Have', 'Preferred Skills', 'Bonus Points', 'Desirable Skills'], title: 'Preferred Qualifications' },
    { key: 'aboutCompany', labels: ['About the Company', 'Company Profile', 'Who We Are', 'About Us', 'Our Team'], title: 'About the Company' }
  ];

  const foundSections = [];
  const lowercaseText = text.toLowerCase();

  // Find all indices of headings in the text
  const occurrences = [];
  headings.forEach(heading => {
    heading.labels.forEach(label => {
      let idx = lowercaseText.indexOf(label.toLowerCase());
      // Handle multiple occurrences of same label if necessary, but first match is usually the header
      if (idx !== -1) {
        occurrences.push({ idx, heading, labelText: label });
      }
    });
  });

  // Sort occurrences by index
  occurrences.sort((a, b) => a.idx - b.idx);

  // Filter overlapping or redundant matches
  const sortedSections = [];
  let lastPos = -1;
  occurrences.forEach(occ => {
    if (occ.idx > lastPos) {
      sortedSections.push(occ);
      lastPos = occ.idx + occ.labelText.length;
    }
  });

  if (sortedSections.length === 0) {
    return [{ title: 'Job Description', content: text }];
  }

  // Slice text into sections
  for (let i = 0; i < sortedSections.length; i++) {
    const current = sortedSections[i];
    const startIdx = current.idx + current.labelText.length;
    const endIdx = (i + 1 < sortedSections.length) ? sortedSections[i + 1].idx : text.length;

    let content = text.slice(startIdx, endIdx).trim();
    // Clean up leading punctuation or newlines
    content = content.replace(/^[:\-\s\r\n]+/, '');

    if (content) {
      sortedSections[i].content = content;
    }
  }

  // Construct sections array
  sortedSections.forEach(sec => {
    if (sec.content) {
      // Avoid duplicate headings in result array
      const existing = foundSections.find(s => s.title === sec.heading.title);
      if (!existing) {
        foundSections.push({ title: sec.heading.title, content: sec.content });
      } else {
        existing.content += '\n\n' + sec.content;
      }
    }
  });

  // Extract any introductory text before first heading
  if (sortedSections[0].idx > 0) {
    const intro = text.slice(0, sortedSections[0].idx).trim();
    if (intro) {
      foundSections.unshift({ title: 'Overview', content: intro });
    }
  }

  return foundSections;
};

export default function JobDescription({ description }) {
  const sections = parseDescription(description);

  if (!description || description.trim() === '') {
    return (
      <div className="text-gray-400 text-sm py-4 italic">
        No job description details provided.
      </div>
    );
  }

  return (
    <div className="space-y-6 select-text max-h-[50vh] overflow-y-auto pr-2">
      {sections.map((section, idx) => (
        <div key={idx} className="border-l-4 border-teal-800 pl-4 py-1">
          <h4 className="text-sm font-bold text-teal-900 uppercase tracking-wider mb-2">
            {section.title}
          </h4>
          <p className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
            {section.content}
          </p>
        </div>
      ))}
    </div>
  );
}
