import React from 'react';
import { FolderGit2, ExternalLink, Github, Brain, ShieldAlert, Sparkles } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Brain Tumour Detection",
      icon: <Brain className="text-biolume-cyan" size={24} />,
      desc: "An advanced MRI-based brain tumour classification system built using deep learning transfer architectures to assist clinical diagnosis.",
      details: [
        "Leveraged transfer learning models including AlexNet and Xception to classify brain MRI scans into tumour and non-tumour classes.",
        "Evaluated classification efficacy comprehensively using statistical metrics: accuracy, precision, recall, and F1-score.",
        "Engineered input image preprocessing pipelines, including skull-stripping and data augmentation to improve training stability."
      ],
      metrics: [
        { label: "AlexNet Training", value: "98.29% Acc" },
        { label: "Xception Training", value: "83.65% Acc" }
      ],
      tags: ["Python", "TensorFlow", "AlexNet", "Xception", "Scikit-learn", "OpenCV"],
      githubLink: "https://github.com/Amirthagk",
    },
    {
      title: "hCAPTCHA Solver",
      icon: <ShieldAlert className="text-biolume-teal" size={24} />,
      desc: "An automated objection-detection CAPTCHA solver powered by deep learning to solve visual hCAPTCHAs in real-time.",
      details: [
        "Trained a custom state-of-the-art YOLOv8 object detector model to recognize 8 specific object classes requested in typical hCAPTCHA tasks.",
        "Maintained high speed and accuracy, achieving quick real-time bounding box prediction and object identification performance.",
        "Curated and labeled a custom bounding-box dataset to train the neural network for robust detection under varied noise profiles."
      ],
      metrics: [
        { label: "Test Accuracy", value: "88% Acc" },
        { label: "Classes Detected", value: "8 Objects" }
      ],
      tags: ["Python", "YOLOv8", "PyTorch", "OpenCV", "Dataset Curation"],
      githubLink: "https://github.com/Amirthagk",
    },
    {
      title: "Life Organizer",
      icon: <Sparkles className="text-ocean-400" size={24} />,
      desc: "A responsive MERN stack productivity dashboard featuring tools for habits, tasks, journaling, and push notifications.",
      details: [
        "Architected a secure full-stack dashboard utilizing MongoDB, Express, React, and Node.js (MERN) with JSON Web Token authentication.",
        "Created an interactive daily habit tracker with automated streaks calculation and a dynamic to-do management panel.",
        "Developed a rich text journaling workspace paired with a customizable client-side alert/notification service."
      ],
      metrics: [
        { label: "Architecture", value: "MERN Stack" },
        { label: "Security", value: "JWT Auth" }
      ],
      tags: ["React.js", "Node.js", "Express.js", "MongoDB", "REST API", "Tailwind CSS"],
      githubLink: "https://github.com/Amirthagk",
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      {/* Background bioluminescent glow spots */}
      <div className="bio-glow w-[350px] h-[350px] bg-ocean-900 bottom-[20%] left-[5%]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-biolume-cyan font-mono text-sm uppercase tracking-widest mb-3">
            <FolderGit2 size={16} />
            <span>Showcase</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">
            Featured <span className="bg-gradient-to-r from-ocean-300 to-biolume-cyan bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-ocean-500 to-biolume-cyan mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div 
              key={idx}
              className="ocean-card p-6 flex flex-col justify-between h-full hover:scale-[1.02] transition-all duration-300 group"
            >
              <div className="space-y-6">
                
                {/* Card Header */}
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-xl bg-ocean-950/80 border border-ocean-900/60">
                    {project.icon}
                  </div>
                  <div className="flex items-center space-x-3">
                    <a 
                      href={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-ocean-950/80 border border-ocean-900/60 text-slate-400 hover:text-white hover:border-ocean-700 transition-colors"
                      title="View Source on GitHub"
                    >
                      <Github size={18} />
                    </a>
                  </div>
                </div>

                {/* Card Body */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold font-heading text-white group-hover:text-biolume-cyan transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed text-left">
                    {project.desc}
                  </p>
                </div>

                {/* Features Checklist */}
                <div className="space-y-2 pt-2 text-left">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Key Accomplishments</span>
                  <ul className="space-y-1.5">
                    {project.details.map((detail, dIdx) => (
                      <li key={dIdx} className="flex items-start text-xs text-slate-400 leading-relaxed">
                        <span className="text-biolume-cyan mr-2 font-mono mt-0.5">•</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Highlight Metrics */}
                <div className="grid grid-cols-2 gap-4 bg-ocean-950/40 border border-ocean-900/50 rounded-xl p-3">
                  {project.metrics.map((metric, mIdx) => (
                    <div key={mIdx} className="text-left">
                      <p className="text-[10px] font-semibold text-slate-500 uppercase font-mono">
                        {metric.label}
                      </p>
                      <p className="text-xs font-bold text-biolume-cyan">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>

              </div>

              {/* Card Footer - Tags */}
              <div className="pt-6 mt-6 border-t border-ocean-900/60">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag, tIdx) => (
                    <span 
                      key={tIdx}
                      className="text-[10px] font-mono px-2 py-1 bg-ocean-950/60 border border-ocean-900/40 text-slate-400 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
