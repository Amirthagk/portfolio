import React, { useState } from 'react';
import { ArrowRight, MessageSquare, Github, Linkedin, Mail, Play, Code2, Terminal, Cpu } from 'lucide-react';

const Hero = () => {
  const [activeTab, setActiveTab] = useState('ml');

  const mlCode = `import torch
import torch.nn as nn

class TumourClassifier(nn.Module):
    def __init__(self):
        super().__init__()
        # AlexNet modified for MRI classification
        self.features = nn.Sequential(
            nn.Conv2d(3, 64, kernel_size=11, stride=4),
            nn.ReLU(inplace=True),
            nn.MaxPool2d(kernel_size=3, stride=2)
        )
        self.classifier = nn.Linear(64 * 6 * 6, 2)

    def forward(self, x):
        x = self.features(x)
        return self.classifier(x.view(x.size(0), -1))

# Training Accuracy achieved: 98.29%
model = TumourClassifier()
print("Model initialized. Ready for training...")`;

  const webCode = `const express = require('express');
const mongoose = require('mongoose');
const app = express();

// MERN Life Organizer API
const habitSchema = new mongoose.Schema({
  title: String,
  streak: Number,
  completedToday: Boolean,
  userId: mongoose.Schema.Types.ObjectId
});

const Habit = mongoose.model('Habit', habitSchema);

app.post('/api/habits/complete', async (req, res) => {
  const { id } = req.body;
  const habit = await Habit.findById(id);
  habit.streak += 1;
  await habit.save();
  res.json({ success: true, newStreak: habit.streak });
});`;

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      {/* Background bioluminescent glow spots */}
      <div className="bio-glow w-[350px] h-[350px] bg-ocean-700 top-[20%] left-[-10%]" />
      <div className="bio-glow w-[400px] h-[400px] bg-biolume-turquoise bottom-[10%] right-[-10%]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Copywriting Section */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            
            {/* Tag / Welcome */}
            <div className="inline-flex items-center space-x-2 bg-ocean-900/60 border border-ocean-800/80 rounded-full px-4 py-1.5 w-fit">
              <span className="w-2 h-2 rounded-full bg-biolume-cyan animate-pulse"></span>
              <span className="text-xs text-ocean-300 font-semibold tracking-wider uppercase font-sans">
                AI/ML & Full-Stack Developer
              </span>
            </div>

            {/* Main Header */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold font-heading text-white tracking-tight">
                Hi, I'm <span className="bg-gradient-to-r from-ocean-300 via-biolume-cyan to-biolume-teal bg-clip-text text-transparent">Amirtha Varshini</span>
              </h1>
              <p className="text-xl sm:text-2xl text-ocean-400 font-semibold font-heading">
                AI / Machine Learning & Full-Stack Engineer
              </p>
            </div>

            {/* Tagline & Objective */}
            <p className="text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
              Bridging the gap between smart algorithms and scalable full-stack applications. 
              Seeking to build impactful software and AI solutions while contributing to innovative technology teams.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a 
                href="#projects" 
                className="group inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-gradient-to-r from-ocean-600 to-biolume-cyan text-[#010816] font-bold text-sm hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-md shadow-ocean-700/20 glow-border"
              >
                View Projects
                <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href="#contact" 
                className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-transparent border border-ocean-800 hover:border-ocean-600 text-slate-300 hover:text-white font-semibold text-sm transition-all duration-300 bg-ocean-950/20 backdrop-blur-sm"
              >
                <MessageSquare size={16} className="mr-2" />
                Contact Me
              </a>
            </div>

            {/* Links and location */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-6 pt-6 border-t border-ocean-900/60 w-fit">
              {/* Location */}
              <div className="flex items-center space-x-2 text-sm text-slate-400">
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-biolume-cyan opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-biolume-cyan"></span>
                </span>
                <span>Perundurai / India</span>
              </div>
              
              {/* Social Media Link Grid */}
              <div className="flex items-center space-x-4">
                <a 
                  href="https://github.com/Amirthagk" 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-ocean-950/80 border border-ocean-900/50 text-slate-400 hover:text-white hover:border-ocean-700 hover:bg-ocean-900/40 transition-all duration-300"
                >
                  <Github size={18} />
                </a>
                <a 
                  href="https://linkedin.com/in/amirtha-varshini-gopalakrishnan-11999131b" 
                  target="_blank" 
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-ocean-950/80 border border-ocean-900/50 text-slate-400 hover:text-white hover:border-ocean-700 hover:bg-ocean-900/40 transition-all duration-300"
                >
                  <Linkedin size={18} />
                </a>
                <a 
                  href="mailto:amirthagav5625@gmail.com"
                  className="p-2 rounded-lg bg-ocean-950/80 border border-ocean-900/50 text-slate-400 hover:text-white hover:border-ocean-700 hover:bg-ocean-900/40 transition-all duration-300"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

          </div>

          {/* Interactive Mock Code Terminal Section */}
          <div className="lg:col-span-5 w-full">
            <div className="w-full rounded-2xl border border-ocean-800/80 bg-ocean-900/80 backdrop-blur-xl shadow-2xl shadow-ocean-950/50 overflow-hidden animate-float">
              
              {/* Window Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-ocean-950 border-b border-ocean-900/60">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f56]"></span>
                  <span className="w-3 h-3 rounded-full bg-[#ffbd2e]"></span>
                  <span className="w-3 h-3 rounded-full bg-[#27c93f]"></span>
                </div>
                <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-mono">
                  <Terminal size={12} />
                  <span>developer_workspace</span>
                </div>
                <div className="w-12"></div>
              </div>

              {/* Tabs selector */}
              <div className="flex border-b border-ocean-900/60 bg-ocean-900/40">
                <button
                  onClick={() => setActiveTab('ml')}
                  className={`flex items-center space-x-2 px-4 py-2 text-xs font-mono border-r border-ocean-900/60 transition-colors ${
                    activeTab === 'ml' 
                      ? 'bg-ocean-950 text-[#06b6d4] border-t-2 border-t-[#06b6d4]' 
                      : 'text-slate-500 hover:text-slate-300 bg-transparent'
                  }`}
                >
                  <Cpu size={12} />
                  <span>model.py</span>
                </button>
                <button
                  onClick={() => setActiveTab('web')}
                  className={`flex items-center space-x-2 px-4 py-2 text-xs font-mono border-r border-ocean-900/60 transition-colors ${
                    activeTab === 'web' 
                      ? 'bg-ocean-950 text-[#0ea5e9] border-t-2 border-t-[#0ea5e9]' 
                      : 'text-slate-500 hover:text-slate-300 bg-transparent'
                  }`}
                >
                  <Code2 size={12} />
                  <span>server.js</span>
                </button>
              </div>

              {/* Editor Console */}
              <div className="p-4 bg-ocean-950 min-h-[300px] overflow-x-auto text-xs font-mono text-left select-all">
                <pre className="text-slate-300">
                  <code>
                    {activeTab === 'ml' ? (
                      <div>
                        <span className="text-orange-400">import</span> torch<br />
                        <span className="text-orange-400">import</span> torch.nn <span className="text-orange-400">as</span> nn<br /><br />
                        <span className="text-orange-400">class</span> <span className="text-blue-400">TumourClassifier</span>(nn.Module):<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-orange-400">def</span> <span className="text-blue-400">__init__</span>(<span className="text-pink-400">self</span>):<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-400">super</span>().__init__()<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-slate-500"># AlexNet modified for MRI classification</span><br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-400">self</span>.features = nn.Sequential(<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;nn.Conv2d(<span className="text-green-400">3</span>, <span className="text-green-400">64</span>, kernel_size=<span className="text-green-400">11</span>, stride=<span className="text-green-400">4</span>),<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;nn.ReLU(inplace=<span className="text-orange-400">True</span>),<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;nn.MaxPool2d(kernel_size=<span className="text-green-400">3</span>, stride=<span className="text-green-400">2</span>)<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;)<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-pink-400">self</span>.classifier = nn.Linear(<span className="text-green-400">64 * 6 * 6</span>, <span className="text-green-400">2</span>)<br /><br />
                        &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-orange-400">def</span> <span className="text-blue-400">forward</span>(<span className="text-pink-400">self</span>, x):<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;x = <span className="text-pink-400">self</span>.features(x)<br />
                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-orange-400">return</span> <span className="text-pink-400">self</span>.classifier(x.view(x.size(<span className="text-green-400">0</span>), <span className="text-green-400">-1</span>))<br /><br />
                        <span className="text-slate-500"># Training Accuracy achieved: 98.29%</span><br />
                        model = TumourClassifier()<br />
                        <span className="text-pink-400">print</span>(<span className="text-yellow-200">"Model initialized. Ready for training..."</span>)
                      </div>
                    ) : (
                      <div>
                        <span className="text-orange-400">const</span> express = <span className="text-pink-400">require</span>(<span className="text-yellow-200">'express'</span>);<br />
                        <span className="text-orange-400">const</span> mongoose = <span className="text-pink-400">require</span>(<span className="text-yellow-200">'mongoose'</span>);<br />
                        <span className="text-orange-400">const</span> app = express();<br /><br />
                        <span className="text-slate-500">// MERN Life Organizer API</span><br />
                        <span className="text-orange-400">const</span> habitSchema = <span className="text-orange-400">new</span> mongoose.Schema(&#123;<br />
                        &nbsp;&nbsp;title: String,<br />
                        &nbsp;&nbsp;streak: Number,<br />
                        &nbsp;&nbsp;completedToday: Boolean,<br />
                        &nbsp;&nbsp;userId: mongoose.Schema.Types.ObjectId<br />
                        &#125;);<br /><br />
                        <span className="text-orange-400">const</span> Habit = mongoose.model(<span className="text-yellow-200">'Habit'</span>, habitSchema);<br /><br />
                        app.post(<span className="text-yellow-200">'/api/habits/complete'</span>, <span className="text-orange-400">async</span> (req, res) =&gt; &#123;<br />
                        &nbsp;&nbsp;<span className="text-orange-400">const</span> &#123; id &#125; = req.body;<br />
                        &nbsp;&nbsp;<span className="text-orange-400">const</span> habit = <span className="text-orange-400">await</span> Habit.findById(id);<br />
                        &nbsp;&nbsp;habit.streak += <span className="text-green-400">1</span>;<br />
                        &nbsp;&nbsp;<span className="text-orange-400">await</span> habit.save();<br />
                        &nbsp;&nbsp;res.json(&#123; success: <span className="text-orange-400">true</span>, newStreak: habit.streak &#125;);<br />
                        &#125;);
                      </div>
                    )}
                  </code>
                </pre>
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between px-4 py-2.5 bg-ocean-950 border-t border-ocean-900/60 text-[10px] text-slate-500 font-mono">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center space-x-1 text-biolume-cyan">
                    <span className="w-1.5 h-1.5 rounded-full bg-biolume-cyan animate-pulse"></span>
                    <span>Live</span>
                  </span>
                  <span>UTF-8</span>
                </div>
                <span>Ln 1, Col 1</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
