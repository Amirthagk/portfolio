import React from 'react';
import { GraduationCap, School, MapPin, Award, Calendar } from 'lucide-react';

const Education = () => {
  const educationList = [
    {
      institution: "Kongu Engineering College",
      degree: "B.Tech in Artificial Intelligence and Machine Learning",
      duration: "2023 - 2027",
      metric: "CGPA: 7.97*",
      location: "Perundurai, India",
      icon: <GraduationCap size={22} className="text-biolume-cyan" />,
      highlights: [
        "Focused study in Neural Networks, Deep Learning, Analysis of Algorithms, and Database Management.",
        "Active member of artificial intelligence developer groups and software development chapters.",
        "Developing hands-on projects combining computer vision model layers and web frontend frameworks."
      ]
    },
    {
      institution: "Cordite Factory Higher Secondary School",
      degree: "Higher Secondary Education (HSC)",
      duration: "2022 - 2023",
      metric: "Percentage: 74.33%",
      location: "Aruvankadu, India",
      icon: <School size={22} className="text-biolume-teal" />,
      highlights: [
        "Specialized in Computer Science, Physics, Chemistry, and Mathematics.",
        "Acquired foundational programming skills in syntax logic, control structures, and algebraic computation."
      ]
    },
    {
      institution: "Mountain Home School and Junior College",
      degree: "Indian Certificate of Secondary Education (ICSE)",
      duration: "2020 - 2021",
      metric: "Percentage: 78.40%",
      location: "Coonoor, India",
      icon: <School size={22} className="text-ocean-400" />,
      highlights: [
        "Maintained high standing in scientific disciplines and math competencies.",
        "Engaged in extracurricular programming logic exercises and analytical problem-solving modules."
      ]
    }
  ];

  return (
    <section id="education" className="py-20 relative">
      {/* Background bioluminescent glow spots */}
      <div className="bio-glow w-[350px] h-[350px] bg-ocean-900 top-[10%] left-[-10%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-biolume-cyan font-mono text-sm uppercase tracking-widest mb-3">
            <GraduationCap size={16} />
            <span>Academic Path</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">
            Education <span className="bg-gradient-to-r from-ocean-300 to-biolume-cyan bg-clip-text text-transparent">History</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-ocean-500 to-biolume-cyan mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {educationList.map((edu, idx) => (
            <div 
              key={idx}
              className="ocean-card p-6 flex flex-col justify-between h-full hover:scale-[1.02] transition-all duration-300 group text-left"
            >
              <div className="space-y-6">
                
                {/* Header info */}
                <div className="flex items-start justify-between">
                  <div className="p-3 rounded-xl bg-ocean-950/80 border border-ocean-900/60">
                    {edu.icon}
                  </div>
                  
                  {/* Metric Score Pill */}
                  <div className="inline-flex items-center space-x-1.5 text-xs text-white font-bold font-mono bg-gradient-to-r from-ocean-800 to-ocean-950/80 border border-ocean-900/60 rounded-full px-3.5 py-1">
                    <Award size={12} className="text-biolume-cyan" />
                    <span>{edu.metric}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-bold font-heading text-white group-hover:text-biolume-cyan transition-colors">
                    {edu.institution}
                  </h3>
                  <p className="text-sm text-slate-300 font-semibold leading-snug">
                    {edu.degree}
                  </p>
                </div>

                {/* Sub Metadata (Date and Location) */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2 text-xs text-slate-500 border-t border-ocean-900/40">
                  <div className="flex items-center space-x-1">
                    <Calendar size={12} />
                    <span>{edu.duration}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MapPin size={12} />
                    <span>{edu.location}</span>
                  </div>
                </div>

                {/* Checklist description */}
                <ul className="space-y-2.5 pt-2">
                  {edu.highlights.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start text-xs text-slate-400 leading-relaxed">
                      <span className="text-biolume-cyan mr-2 font-mono">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Education;
