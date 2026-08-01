import React from 'react';
import { Calendar, Briefcase, Award, ArrowUpRight, GraduationCap, CheckCircle } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: "ML Intern (Online Mode)",
      company: "Generative AI Consortium",
      duration: "2025 (6 weeks)",
      details: [
        "Completed a highly intensive 6-week internship program focused on Generative AI concepts, LLM architectures, and AI applications.",
        "Gained hands-on experience experimenting with generative models, prompts optimization, and AI solution frameworks.",
        "Awarded official Certificate of Completion on April 30, 2025."
      ],
      linkText: "Verify Completion",
      link: "https://linkedin.com/in/amirtha-varshini-gopalakrishnan-11999131b"
    }
  ];

  const certifications = [
    {
      title: "Java SE 17 Developer",
      issuer: "Oracle Certified Professional",
      date: "February 18, 2026",
      score: "80% Score",
      details: [
        "Demonstrated technical proficiency in core Java syntax, object-oriented programming (OOP) principles, and modular application design.",
        "Validated mastery in advanced Java features, multi-threading, stream APIs, exception handling, and modern functional techniques.",
        "Scored a high 80% marks on the professional certification examination."
      ],
      linkText: "Credential Details",
      link: "https://linkedin.com/in/amirtha-varshini-gopalakrishnan-11999131b"
    }
  ];

  return (
    <section id="experience" className="py-20 relative bg-ocean-950/20">
      {/* Background bioluminescent glow spots */}
      <div className="bio-glow w-[300px] h-[300px] bg-ocean-800 top-[20%] right-[5%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-biolume-cyan font-mono text-sm uppercase tracking-widest mb-3">
            <Briefcase size={16} />
            <span>Timeline</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">
            Experience & <span className="bg-gradient-to-r from-ocean-300 to-biolume-cyan bg-clip-text text-transparent">Certifications</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-ocean-500 to-biolume-cyan mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Timeline Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Experience Column */}
          <div className="space-y-8 text-left">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 rounded-xl bg-ocean-950/80 border border-ocean-900/60 text-biolume-cyan">
                <Briefcase size={20} />
              </div>
              <h3 className="text-xl font-bold font-heading text-white">Work Experience</h3>
            </div>
            
            <div className="space-y-6 border-l border-ocean-900/80 pl-6 ml-6">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline bullet dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-ocean-950 border-2 border-biolume-cyan group-hover:bg-biolume-cyan transition-colors duration-300" />
                  
                  <div className="ocean-card p-6 relative">
                    {/* Time pill */}
                    <div className="inline-flex items-center space-x-1.5 text-xs text-biolume-cyan font-semibold font-mono bg-ocean-950/60 border border-ocean-900/60 rounded-full px-3 py-1 mb-4">
                      <Calendar size={12} />
                      <span>{exp.duration}</span>
                    </div>

                    <h4 className="text-lg font-bold font-heading text-white group-hover:text-biolume-cyan transition-colors">
                      {exp.role}
                    </h4>
                    <p className="text-sm font-semibold text-slate-400 mb-4">
                      {exp.company}
                    </p>
                    
                    <ul className="space-y-2 mb-4">
                      {exp.details.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start text-xs text-slate-400 leading-relaxed">
                          <CheckCircle size={12} className="text-biolume-cyan mr-2 mt-0.5 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <a 
                      href={exp.link} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center text-xs font-semibold text-biolume-cyan hover:text-white transition-colors group-hover:underline"
                    >
                      {exp.linkText}
                      <ArrowUpRight size={14} className="ml-1" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="space-y-8 text-left">
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 rounded-xl bg-ocean-950/80 border border-ocean-900/60 text-biolume-teal">
                <Award size={20} />
              </div>
              <h3 className="text-xl font-bold font-heading text-white">Professional Certifications</h3>
            </div>

            <div className="space-y-6 border-l border-ocean-900/80 pl-6 ml-6">
              {certifications.map((cert, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline bullet dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-ocean-950 border-2 border-biolume-teal group-hover:bg-biolume-teal transition-colors duration-300" />

                  <div className="ocean-card p-6 relative">
                    {/* Score/Date badge */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      <div className="inline-flex items-center space-x-1.5 text-xs text-biolume-teal font-semibold font-mono bg-ocean-950/60 border border-ocean-900/60 rounded-full px-3 py-1">
                        <Calendar size={12} />
                        <span>{cert.date}</span>
                      </div>
                      <div className="inline-flex items-center text-xs text-white font-bold font-mono bg-gradient-to-r from-biolume-teal to-biolume-cyan rounded-full px-3 py-1 text-ocean-950">
                        <span>{cert.score}</span>
                      </div>
                    </div>

                    <h4 className="text-lg font-bold font-heading text-white group-hover:text-biolume-teal transition-colors">
                      {cert.title}
                    </h4>
                    <p className="text-sm font-semibold text-slate-400 mb-4">
                      {cert.issuer}
                    </p>

                    <ul className="space-y-2 mb-4">
                      {cert.details.map((bullet, bIdx) => (
                        <li key={bIdx} className="flex items-start text-xs text-slate-400 leading-relaxed">
                          <CheckCircle size={12} className="text-biolume-teal mr-2 mt-0.5 shrink-0" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    <a 
                      href={cert.link} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="inline-flex items-center text-xs font-semibold text-biolume-teal hover:text-white transition-colors group-hover:underline"
                    >
                      {cert.linkText}
                      <ArrowUpRight size={14} className="ml-1" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Experience;
