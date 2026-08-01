import React from 'react';
import { Cpu, Terminal, Globe, PocketKnife, Wrench, Settings } from 'lucide-react';

const Skills = () => {
  const categories = [
    {
      title: "Languages",
      icon: <Terminal className="text-biolume-cyan" size={20} />,
      skills: [
        { name: "Python", rating: "Expert" },
        { name: "Java", rating: "Advanced" },
        { name: "JavaScript", rating: "Advanced" },
        { name: "HTML5 / CSS3", rating: "Advanced" }
      ]
    },
    {
      title: "Domains & Core Fields",
      icon: <Globe className="text-biolume-teal" size={20} />,
      skills: [
        { name: "Machine Learning", rating: "Core Focus" },
        { name: "Full Stack Development", rating: "Core Focus" },
        { name: "Object Detection", rating: "Specialized" },
        { name: "Data Science & Analytics", rating: "Analytical" }
      ]
    },
    {
      title: "AI / Machine Learning",
      icon: <Cpu className="text-ocean-400" size={20} />,
      skills: [
        { name: "TensorFlow" },
        { name: "YOLOv8" },
        { name: "Keras" },
        { name: "OpenCV" },
        { name: "Scikit-learn" },
        { name: "NumPy" },
        { name: "Pandas" },
        { name: "NLTK" }
      ]
    },
    {
      title: "Web & Backend",
      icon: <Settings className="text-biolume-blue" size={20} />,
      skills: [
        { name: "React.js" },
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "REST APIs" },
        { name: "MongoDB" },
        { name: "JSON / WebSockets" }
      ]
    },
    {
      title: "Tools & Methodologies",
      icon: <Wrench className="text-sky-300" size={20} />,
      skills: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "PowerBI" },
        { name: "Jupyter Notebook" },
        { name: "UML Diagrams" },
        { name: "OOP Principles" }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 relative bg-ocean-950/20">
      {/* Bioluminescent glow spots */}
      <div className="bio-glow w-[300px] h-[300px] bg-ocean-800 top-[10%] right-[10%]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-biolume-cyan font-mono text-sm uppercase tracking-widest mb-3">
            <Cpu size={16} />
            <span>Technologies</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">
            Technical <span className="bg-gradient-to-r from-ocean-300 to-biolume-cyan bg-clip-text text-transparent">Skills</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-ocean-500 to-biolume-cyan mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div 
              key={index} 
              className={`ocean-card p-6 flex flex-col justify-start h-full group ${
                index === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              {/* Category Header */}
              <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-ocean-900/60">
                <div className="p-2.5 rounded-xl bg-ocean-950/80 border border-ocean-900/60 text-white">
                  {category.icon}
                </div>
                <h3 className="text-lg font-bold font-heading text-white">
                  {category.title}
                </h3>
              </div>

              {/* Skills Badge Grid */}
              <div className="flex flex-wrap gap-2.5">
                {category.skills.map((skill, sIdx) => (
                  <div
                    key={sIdx}
                    className="flex items-center space-x-2 bg-ocean-950/60 border border-ocean-900/40 rounded-xl px-3.5 py-2 hover:border-ocean-700/80 hover:bg-[#020b18]/90 transition-all duration-300 group/badge"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-biolume-cyan group-hover/badge:bg-white group-hover/badge:scale-125 transition-all"></span>
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-semibold text-slate-300 group-hover/badge:text-white transition-colors">
                        {skill.name}
                      </span>
                      {skill.rating && (
                        <span className="text-[9px] font-mono text-ocean-400 font-bold uppercase mt-0.5">
                          {skill.rating}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
