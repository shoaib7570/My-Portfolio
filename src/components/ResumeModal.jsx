import React, { useState } from 'react';
import { 
  X, 
  Printer, 
  Copy, 
  Check, 
  Download, 
  Loader2, 
  FileText
} from 'lucide-react';
import { resumeData } from '../data/resumeData';
import { jsPDF } from 'jspdf';

export const ResumeModal = ({ onClose }) => {
  const { personal, experiences, education, projects, skillCategories, certifications, awards } = resumeData;
  const [copied, setCopied] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  const handleCopyText = () => {
    const text = `
SHOAIB RAZA
${personal.email} | ${personal.phone} | ${personal.location}
LinkedIn: ${personal.linkedin}
GitHub: ${personal.github}
HackerRank: ${personal.hackerrank}

OBJECTIVE
${personal.objective}

WORK EXPERIENCE
SLOG Solutions Pvt. Ltd., Front End Intern - Dehradun
- Worked on government projects, corporate training, faculty development programs, and consulting assignments.
- Demonstrated strong skills in front-end development, UI/UX design, and logical problem-solving.
- Improved coding efficiency, analytical thinking, and understanding of modern web workflows.
- Collaborated with industry experts on real-world projects.

EDUCATION
Bachelor of Technology in Computer Science Engineering, Uttarakhand Technical University (08/2022 - 06/2026) | CGPA: 6.8/10

PROJECT EXPERIENCE
1. Explore Express - Full-Stack Online Shopping Application (05/2026 - 07/2026)
   - Created a modern e-commerce platform with secure user authentication and product management.
   - Added product search, categories, wishlist, shopping cart, order tracking, and responsive UI.
   - Developed backend APIs using Express.js and MongoDB.

2. HireWire - FindingJobs Portal Web Application
   - Built using the MERN stack (MongoDB, Express.js, React.js, Node.js).
   - Allows users to search for jobs, apply easily, and track applications in real time.

3. User Management System
   - RESTful APIs CRUD operation Web Application built using Node.js, Express.js, EJS, and MySQL.

SKILLS
Technical: Java, JavaScript, Node.js, Express.js, React.js, MySQL, MongoDB, RESTful APIs, Git, GitHub, HTML, CSS, Bootstrap, DSA (Java), OOPs, AI/ML, Python.
Soft Skills: Problem solving, Communication skills, Leadership, Time management, Quick Learner.

CERTIFICATIONS
- Oracle Cloud Infrastructure 2025 Generative AI Professional
- Front-End Developer Internship Certificate (SLOG Solution Pvt. Ltd. Dehradun)
- Certification of Recognition (Uttarakhand Technical University)

AWARDS
- Achievement award for active contribution and performance - IDEAKODE (22/10/2025 - KodeKalesh Hackathon)
`;

    navigator.clipboard.writeText(text.trim());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getResumeText = () => {
    return `===================================================================
SHOAIB RAZA
Full-Stack MERN Developer & Software Engineer
Email: ${personal.email} | Phone: ${personal.phone} | Location: ${personal.location}
LinkedIn: ${personal.linkedin}
GitHub: ${personal.github}
HackerRank: ${personal.hackerrank}
===================================================================

OBJECTIVE:
${personal.objective}

WORK EXPERIENCE:
1. SLOG Solutions Pvt. Ltd., Dehradun
   Role: Front End Intern (02/2024 - 05/2024)
   - Developed responsive UI modules and web applications using HTML, CSS, JavaScript, and Bootstrap.
   - Collaborated on government projects, corporate training programs, and client consulting assignments.
   - Enhanced front-end workflows, cross-browser compatibility, and modular component design.

EDUCATION:
- Bachelor of Technology in Computer Science Engineering
  Uttarakhand Technical University, Dehradun (08/2022 - 06/2026)
  CGPA: 6.8 / 10.0

KEY PROJECTS:
1. Explore Express - Full-Stack E-Commerce Application (MERN Stack)
   - Developed full e-commerce platform with Node.js, Express.js, React.js, and MongoDB.
   - Built secure JWT authentication, product catalog, search filters, cart, wishlist, and order tracking.

2. HireWire - Job Search & Recruitment Portal (MERN Stack)
   - Created full-stack job application portal with role-based access for candidates and recruiters.
   - Enabled real-time application status tracking, bookmarking, and Express REST API integration.

3. User Management System (Node.js, Express, MySQL, EJS)
   - Designed RESTful API architecture with CRUD operations, session management, and MySQL indexing.

TECHNICAL SKILLS:
- Languages: Java, JavaScript, Python, SQL, HTML5, CSS3
- Web Frameworks: React.js, Node.js, Express.js, Bootstrap, RESTful APIs
- Databases: MongoDB, MySQL
- Tools: Git, GitHub, Postman, VS Code, IntelliJ IDEA
- Core CS: Data Structures & Algorithms (Java), OOPs, AI/ML

CERTIFICATIONS & RECOGNITION:
- Oracle Cloud Infrastructure 2025 Generative AI Professional Certification
- Front-End Developer Internship Certificate (SLOG Solutions Pvt. Ltd.)
- Certificate of Recognition (Uttarakhand Technical University)

HONORS & AWARDS:
- Achievement Award - IDEAKODE Hackathon (KodeKalesh 2025)
===================================================================`;
  };

  const handleDownloadTxt = () => {
    const textContent = getResumeText();
    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Shoaib_Raza_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const generateDirectPdf = () => {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const margin = 15;
    let y = 18;
    const pageWidth = doc.internal.pageSize.getWidth();

    // Header
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(2, 132, 199);
    doc.text('SHOAIB RAZA', margin, y);
    y += 6;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(5, 150, 105);
    doc.text('Full-Stack MERN Developer & Software Engineer', margin, y);
    y += 6;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(`${personal.email} | ${personal.phone} | ${personal.location}`, margin, y);
    y += 5;
    doc.text(`LinkedIn: ${personal.linkedin} | GitHub: ${personal.github}`, margin, y);
    y += 7;

    // Divider line
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.5);
    doc.line(margin, y, pageWidth - margin, y);
    y += 6;

    const checkPageBreak = (needed) => {
      if (y + needed > 280) {
        doc.addPage();
        y = 15;
      }
    };

    const addSectionHeader = (title) => {
      checkPageBreak(12);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text(title.toUpperCase(), margin, y);
      y += 2;
      doc.setDrawColor(2, 132, 199);
      doc.setLineWidth(0.8);
      doc.line(margin, y, pageWidth - margin, y);
      y += 5;
    };

    // Objective
    addSectionHeader('Professional Objective');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(51, 65, 85);
    const splitObjective = doc.splitTextToSize(personal.objective, pageWidth - 2 * margin);
    doc.text(splitObjective, margin, y);
    y += splitObjective.length * 4.5 + 4;

    // Work Experience
    addSectionHeader('Work Experience');
    experiences.forEach((exp) => {
      checkPageBreak(20);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(`${exp.role} — ${exp.company}`, margin, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text(`${exp.location} | ${exp.period}`, pageWidth - margin, y, { align: 'right' });
      y += 5;

      (exp.points || []).forEach((hl) => {
        checkPageBreak(8);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(51, 65, 85);
        const splitHl = doc.splitTextToSize(`• ${hl}`, pageWidth - 2 * margin - 4);
        doc.text(splitHl, margin + 2, y);
        y += splitHl.length * 4 + 1;
      });
      y += 3;
    });

    // Education
    addSectionHeader('Education');
    education.forEach((edu) => {
      checkPageBreak(15);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(edu.degree, margin, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text(edu.period, pageWidth - margin, y, { align: 'right' });
      y += 4.5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      doc.text(`${edu.institution}, ${edu.location}`, margin, y);
      if (edu.cgpa) {
        doc.setTextColor(5, 150, 105);
        doc.text(` (CGPA: ${edu.cgpa})`, margin + doc.getTextWidth(`${edu.institution}, ${edu.location}`), y);
      }
      y += 6;
    });

    // Key Projects
    addSectionHeader('Key Projects');
    projects.forEach((proj) => {
      checkPageBreak(20);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(proj.title, margin, y);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(2, 132, 199);
      const techText = (proj.techStack || []).slice(0, 5).join(', ');
      doc.text(`[${techText}]`, pageWidth - margin, y, { align: 'right' });
      y += 4.5;

      const projectHighlights = proj.highlights || [proj.description];
      projectHighlights.forEach((desc) => {
        checkPageBreak(8);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9);
        doc.setTextColor(51, 65, 85);
        const splitDesc = doc.splitTextToSize(`• ${desc}`, pageWidth - 2 * margin - 4);
        doc.text(splitDesc, margin + 2, y);
        y += splitDesc.length * 4 + 1;
      });
      y += 3;
    });

    // Technical Skills
    addSectionHeader('Technical Skills');
    skillCategories.forEach((cat) => {
      checkPageBreak(8);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42);
      doc.text(`${cat.title}: `, margin, y);
      const titleWidth = doc.getTextWidth(`${cat.title}: `);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(51, 65, 85);
      const skillsText = cat.skills.map(s => s.name).join(', ');
      const splitSkills = doc.splitTextToSize(skillsText, pageWidth - 2 * margin - titleWidth);
      doc.text(splitSkills, margin + titleWidth, y);
      y += Math.max(splitSkills.length * 4.5, 5);
    });
    y += 2;

    // Certifications & Awards
    addSectionHeader('Certifications & Awards');
    certifications.forEach((cert) => {
      checkPageBreak(6);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      doc.text(`• ${cert.title} — ${cert.issuer} (${cert.date || ''})`, margin, y);
      y += 4.5;
    });
    awards.forEach((award) => {
      checkPageBreak(6);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      doc.text(`• ${award.title} (${award.organization}) — ${award.description}`, margin, y);
      y += 4.5;
    });

    doc.save('Shoaib_Raza_Resume.pdf');
  };

  const handleDownloadPdf = async () => {
    setIsGeneratingPdf(true);

    try {
      generateDirectPdf();
    } catch (err) {
      console.error('PDF generation error:', err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handlePrint = () => {
    const element = document.getElementById('resume-printable-area');
    
    if (element) {
      const printWindow = window.open('', '_blank', 'width=850,height=1000');
      if (printWindow) {
        printWindow.document.write(`
          <!DOCTYPE html>
          <html>
            <head>
              <title>Shoaib Raza - Resume</title>
              <style>
                body {
                  font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
                  margin: 0;
                  padding: 32px;
                  color: #0f172a;
                  background: #ffffff;
                  line-height: 1.5;
                  font-size: 13px;
                }
                h1 { color: #0284c7; margin: 0 0 4px 0; font-size: 24px; font-weight: bold; }
                h2 { font-size: 14px; text-transform: uppercase; border-bottom: 2px solid #0284c7; padding-bottom: 4px; margin-top: 18px; color: #0f172a; font-weight: bold; }
                a { color: #0284c7; text-decoration: none; }
                .text-emerald-400, .text-emerald-500 { color: #059669 !important; }
                .text-sky-400 { color: #0284c7 !important; }
                .text-slate-400, .text-slate-500 { color: #475569 !important; }
                .bg-slate-900, .bg-slate-950 { background-color: #f8fafc !important; color: #0f172a !important; border-color: #cbd5e1 !important; }
                .border-slate-800 { border-color: #e2e8f0 !important; }
                @media print {
                  body { padding: 0; }
                }
              </style>
            </head>
            <body>
              ${element.innerHTML}
              <script>
                window.onload = function() {
                  setTimeout(function() {
                    window.print();
                    window.close();
                  }, 300);
                };
              </script>
            </body>
          </html>
        `);
        printWindow.document.close();
        return;
      }
    }

    try {
      window.print();
    } catch (e) {
      handleDownloadPdf();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Header toolbar */}
        <div className="p-4 border-b border-slate-800 bg-slate-950/90 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-100 text-sm">Shoaib Raza — Official Resume</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleDownloadPdf}
              disabled={isGeneratingPdf}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500 text-slate-950 hover:bg-emerald-400 transition-colors flex items-center gap-1.5 shadow-md shadow-emerald-500/20 disabled:opacity-50"
              title="Download high-quality PDF document"
            >
              {isGeneratingPdf ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Download className="w-3.5 h-3.5" />
              )}
              <span>{isGeneratingPdf ? 'Generating PDF...' : 'Download PDF'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700 flex items-center gap-1.5 transition-colors border border-slate-700"
              title="Print resume or save via print dialog"
            >
              <Printer className="w-3.5 h-3.5 text-emerald-400" />
              <span>Print Window</span>
            </button>

            <button
              onClick={handleDownloadTxt}
              className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-800/80 text-teal-300 hover:text-teal-200 flex items-center gap-1.5 transition-colors border border-teal-500/20"
              title="Save plain text resume file (.txt)"
            >
              <FileText className="w-3.5 h-3.5 text-teal-400" />
              <span>Save .TXT</span>
            </button>

            <button
              onClick={handleCopyText}
              className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-800/80 text-slate-300 hover:text-white flex items-center gap-1.5 transition-colors"
              title="Copy text to clipboard"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-white bg-slate-800/60 ml-1"
              title="Close Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Printable View Body */}
        <div
          id="resume-printable-area"
          className="p-8 overflow-y-auto flex-1 bg-slate-950 text-slate-200 space-y-6 text-xs print:text-black print:bg-white print:p-0"
        >
          
          {/* Header */}
          <div className="border-b border-slate-800 print:border-black pb-4 text-center sm:text-left">
            <h1 className="text-2xl font-extrabold text-slate-100 print:text-black tracking-tight">{personal.name}</h1>
            <p className="text-emerald-400 print:text-black font-semibold text-xs mt-0.5">{personal.title}</p>
            
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3 text-[11px] text-slate-400 print:text-gray-800">
              <span>{personal.email}</span>
              <span>•</span>
              <span>{personal.phone}</span>
              <span>•</span>
              <span>{personal.location}</span>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-1.5 text-[11px] text-emerald-400 print:text-gray-900">
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/shoaib-raza-330572259</a>
              <span>•</span>
              <a href={personal.github} target="_blank" rel="noopener noreferrer">github.com/shoaib7570</a>
              <span>•</span>
              <a href={personal.hackerrank} target="_blank" rel="noopener noreferrer">hackerrank.com/profile/rshoaib869</a>
            </div>
          </div>

          {/* Objective */}
          <div>
            <h2 className="font-bold text-slate-100 print:text-black text-xs uppercase tracking-wider border-b border-slate-800 print:border-black pb-1 mb-2">
              Objective
            </h2>
            <p className="text-slate-300 print:text-gray-800 leading-relaxed">{personal.objective}</p>
          </div>

          {/* Work Experience */}
          <div>
            <h2 className="font-bold text-slate-100 print:text-black text-xs uppercase tracking-wider border-b border-slate-800 print:border-black pb-1 mb-3">
              Work Experience
            </h2>
            {experiences.map(exp => (
              <div key={exp.id} className="space-y-1.5">
                <div className="flex justify-between font-semibold text-slate-200 print:text-black">
                  <span>{exp.company}, <span className="italic font-normal">{exp.role}</span></span>
                  <span>{exp.location}</span>
                </div>
                <ul className="list-disc list-inside text-slate-300 print:text-gray-800 space-y-1 pl-1">
                  {exp.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Education */}
          <div>
            <h2 className="font-bold text-slate-100 print:text-black text-xs uppercase tracking-wider border-b border-slate-800 print:border-black pb-1 mb-2">
              Education
            </h2>
            {education.map((edu, i) => (
              <div key={i} className="flex justify-between text-slate-300 print:text-gray-800">
                <div>
                  <div className="font-semibold text-slate-200 print:text-black">{edu.degree}</div>
                  <div>{edu.institution}</div>
                  <div className="font-mono text-emerald-400 print:text-black font-semibold">CGPA - {edu.cgpa}</div>
                </div>
                <div className="text-right">
                  <div>{edu.period}</div>
                  <div>{edu.location}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Project Experience */}
          <div>
            <h2 className="font-bold text-slate-100 print:text-black text-xs uppercase tracking-wider border-b border-slate-800 print:border-black pb-1 mb-3">
              Project Experience
            </h2>
            <div className="space-y-4">
              {projects.map(p => (
                <div key={p.id} className="space-y-1">
                  <div className="flex justify-between font-semibold text-slate-200 print:text-black">
                    <span>{p.title} – <span className="italic font-normal">{p.subtitle}</span></span>
                    {p.dates && <span>{p.dates}</span>}
                  </div>
                  <ul className="list-disc list-inside text-slate-300 print:text-gray-800 space-y-1 pl-1">
                    {p.features.map((f, fi) => (
                      <li key={fi}>{f}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Skills */}
          <div>
            <h2 className="font-bold text-slate-100 print:text-black text-xs uppercase tracking-wider border-b border-slate-800 print:border-black pb-1 mb-2">
              Skills
            </h2>
            <div className="space-y-1 text-slate-300 print:text-gray-800">
              <div><strong className="text-slate-200 print:text-black">Technical Skills:</strong> Java, JavaScript, Node.js, Express.js, React.js, MySQL, MongoDB, RESTful APIs, Git, GitHub, HTML, CSS, Bootstrap, DSA(Java), OOPs, AI/ML</div>
              <div><strong className="text-slate-200 print:text-black">Soft Skills & Competencies:</strong> Problem solving, Communication skills, Leadership, Time management, Quick Learner</div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <h2 className="font-bold text-slate-100 print:text-black text-xs uppercase tracking-wider border-b border-slate-800 print:border-black pb-1 mb-2">
              Certifications and Training
            </h2>
            <ul className="list-disc list-inside text-slate-300 print:text-gray-800 space-y-1">
              {certifications.map((c, i) => (
                <li key={i}><strong className="text-slate-200 print:text-black">{c.title}</strong> – {c.issuer}</li>
              ))}
            </ul>
          </div>

          {/* Awards */}
          <div>
            <h2 className="font-bold text-slate-100 print:text-black text-xs uppercase tracking-wider border-b border-slate-800 print:border-black pb-1 mb-2">
              Awards & Honors
            </h2>
            {awards.map((a, i) => (
              <div key={i} className="flex justify-between text-slate-300 print:text-gray-800">
                <div>
                  <div className="font-semibold text-slate-200 print:text-black">{a.title}</div>
                  <div>{a.organization} – {a.event}</div>
                </div>
                <div>{a.date}</div>
              </div>
            ))}
          </div>

          {/* Languages */}
          <div>
            <h2 className="font-bold text-slate-100 print:text-black text-xs uppercase tracking-wider border-b border-slate-800 print:border-black pb-1 mb-2">
              Languages
            </h2>
            <div className="text-slate-300 print:text-gray-800">{personal.languages.join(' • ')}</div>
          </div>

        </div>

      </div>
    </div>
  );
};
