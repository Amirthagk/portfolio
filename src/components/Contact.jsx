import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Linkedin, Github, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setIsSuccess(false), 5000);
    }, 1500);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: <Mail className="text-biolume-cyan" size={20} />,
      label: "Email",
      value: "amirthagav5625@gmail.com",
      href: "mailto:amirthagav5625@gmail.com"
    },
    {
      icon: <Phone className="text-biolume-teal" size={20} />,
      label: "Phone",
      value: "+91 8072494820",
      href: "tel:+918072494820"
    },
    {
      icon: <MapPin className="text-ocean-400" size={20} />,
      label: "Location",
      value: "Perundurai / India",
      href: "https://maps.google.com/?q=Perundurai,India"
    }
  ];

  return (
    <section id="contact" className="py-20 relative bg-ocean-950/20">
      {/* Background bioluminescent glow spots */}
      <div className="bio-glow w-[350px] h-[350px] bg-biolume-cyan bottom-[-5%] left-[10%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-biolume-cyan font-mono text-sm uppercase tracking-widest mb-3">
            <MessageSquare size={16} />
            <span>Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white tracking-tight">
            Contact <span className="bg-gradient-to-r from-ocean-300 to-biolume-cyan bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="h-1 w-20 bg-gradient-to-r from-ocean-500 to-biolume-cyan mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Info Side (Left 5 Columns) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 text-left">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold font-heading text-white">Let's discuss your next project</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                Whether you're looking to build an automated machine learning classification model, set up real-time computer vision networks, or develop a robust MERN stack application, feel free to connect!
              </p>
            </div>

            {/* Info Cards */}
            <div className="space-y-4">
              {contactInfo.map((info, idx) => (
                <a 
                  key={idx}
                  href={info.href}
                  target={info.label === "Location" ? "_blank" : "_self"}
                  rel="noreferrer"
                  className="ocean-card p-4 flex items-center space-x-4 hover:border-ocean-700/80 hover:bg-[#020b18]/90 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-xl bg-ocean-950/80 border border-ocean-900/60 text-white">
                    {info.icon}
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">
                      {info.label}
                    </span>
                    <span className="text-sm font-semibold text-slate-300 group-hover:text-white transition-colors">
                      {info.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Grid */}
            <div className="pt-6 border-t border-ocean-900/60">
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Connect Online</p>
              <div className="flex items-center space-x-4">
                <a 
                  href="https://github.com/Amirthagk" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-white px-4 py-2 bg-ocean-950/60 border border-ocean-900/60 rounded-xl hover:border-ocean-800 transition-all"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
                <a 
                  href="https://linkedin.com/in/amirtha-varshini-gopalakrishnan-11999131b" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="flex items-center space-x-2 text-xs font-semibold text-slate-400 hover:text-white px-4 py-2 bg-ocean-950/60 border border-ocean-900/60 rounded-xl hover:border-ocean-800 transition-all"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Form Side (Right 7 Columns) */}
          <div className="lg:col-span-7">
            <div className="ocean-card p-8">
              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                      Your Name
                    </label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required 
                      value={formState.name}
                      onChange={handleChange}
                      placeholder="Amirtha G"
                      className="w-full bg-ocean-950/60 border border-ocean-900/80 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-biolume-cyan focus:ring-1 focus:ring-biolume-cyan transition-all duration-300"
                    />
                  </div>
                  
                  {/* Email Input */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                      Your Email
                    </label>
                    <input 
                      type="email" 
                      id="email" 
                      name="email" 
                      required 
                      value={formState.email}
                      onChange={handleChange}
                      placeholder="name@domain.com"
                      className="w-full bg-ocean-950/60 border border-ocean-900/80 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-biolume-cyan focus:ring-1 focus:ring-biolume-cyan transition-all duration-300"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                    Subject
                  </label>
                  <input 
                    type="text" 
                    id="subject" 
                    name="subject" 
                    required 
                    value={formState.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Job Opportunity"
                    className="w-full bg-ocean-950/60 border border-ocean-900/80 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-biolume-cyan focus:ring-1 focus:ring-biolume-cyan transition-all duration-300"
                  />
                </div>

                {/* Message Input */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-semibold text-slate-400 uppercase tracking-wider font-mono">
                    Message
                  </label>
                  <textarea 
                    id="message" 
                    name="message" 
                    required 
                    rows="5"
                    value={formState.message}
                    onChange={handleChange}
                    placeholder="Hi Amirtha, I would like to discuss a machine learning pipeline..."
                    className="w-full bg-ocean-950/60 border border-ocean-900/80 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-biolume-cyan focus:ring-1 focus:ring-biolume-cyan transition-all duration-300 resize-none"
                  ></textarea>
                </div>

                {/* Submit Action */}
                <div className="flex items-center justify-between pt-2">
                  
                  {isSuccess ? (
                    <div className="flex items-center space-x-2 text-biolume-teal text-sm font-semibold">
                      <CheckCircle2 size={18} />
                      <span>Message sent successfully!</span>
                    </div>
                  ) : <div />}

                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-gradient-to-r from-ocean-600 to-biolume-cyan text-ocean-950 font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:scale-100 disabled:pointer-events-none hover:shadow-lg hover:shadow-ocean-700/20 font-sans"
                  >
                    {isSubmitting ? (
                      <span className="w-5 h-5 rounded-full border-2 border-r-transparent border-ocean-950 animate-spin" />
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={14} className="ml-2" />
                      </>
                    )}
                  </button>
                </div>

              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

export default Contact;
