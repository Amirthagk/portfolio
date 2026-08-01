import React from 'react';
import { User, GraduationCap, Award, BrainCircuit, Code } from 'lucide-react';

const About = () => {
  const stats = [
    {
      icon: <BrainCircuit className="text-biolume-cyan" size={24} />,
      value: "98.29%",
      label: "AlexNet Training Accuracy",
      desc: "Brain tumour MRI classification"
    },
    {
      icon: <Award className="text-biolume-teal" size={24} />,
      value: "80%",
      label: "Oracle Java SE 17",
      desc: "Professional developer certification"
    },
    {
      icon: <Code className="text-ocean-400" size={24} />,
      value: "MERN Stack",
      label: "Full-Stack Development",
      desc: "Scalable productivity suites"
    },
    {
      icon: <GraduationCap className="text-biolume-blue" size={24} />,
      value: "7.97 CGPA",
      label: "B.Tech AI & ML Student",
      desc: "Kongu Engineering College"
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-biolume-cyan font-mono text-sm uppercase tracking-widest mb-3">
            <User size={16} />
            <span>Biography</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">
            About <span className="bg-gradient-to-r from-ocean-300 to-biolume-cyan bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-ocean-500 to-biolume-cyan mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Biography Text (Left) */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl font-bold font-heading text-white">
              Passionate about building the future of AI & Software
            </h3>
            <p className="text-slate-400 leading-relaxed">
              I am a Software Engineering Student pursuing my <strong>B.Tech in Artificial Intelligence and Machine Learning</strong> at <strong>Kongu Engineering College</strong> (CGPA: 7.97). My technical focus is centered on designing neural architectures and deploying full-stack web platforms that interface seamlessly with intelligent models.
            </p>
            <p className="text-slate-400 leading-relaxed">
              With solid programming experience in <strong>Python, Java, and JavaScript</strong>, I have cultivated a strong foundation in problem-solving, OOP concepts, data analytics, and cloud databases. I excel at converting complex analytical challenges into structured, elegant codebase solutions.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Whether building automated real-time object detection pipelines (using frameworks like YOLOv8) or deploying responsive, feature-rich productivity portals (MERN stack), I aim to deliver high-quality, performant applications.
            </p>
            
            {/* Quick stats details */}
            <div className="border-l-2 border-ocean-700/50 pl-4 py-2 bg-ocean-950/20 rounded-r-xl">
              <span className="italic text-sm text-slate-400">
                "Seeking to build impactful software and AI solutions while contributing to innovative technology teams."
              </span>
            </div>
          </div>

          {/* Metric KPI Cards (Right) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat, idx) => (
              <div 
                key={idx} 
                className="ocean-card p-6 flex flex-col justify-between hover:scale-[1.03] transition-transform duration-300 relative group"
              >
                {/* Accent glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-ocean-700/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-xl bg-ocean-950/80 border border-ocean-900/60">
                    {stat.icon}
                  </div>
                </div>
                <div className="space-y-1 relative z-10">
                  <h4 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </h4>
                  <p className="text-sm font-semibold text-slate-200">
                    {stat.label}
                  </p>
                  <p className="text-xs text-slate-500">
                    {stat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default About;
