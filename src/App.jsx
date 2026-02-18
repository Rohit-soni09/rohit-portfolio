import React, { useState, useEffect } from 'react';
import { 
  Linkedin, 
  Mail, 
  Phone, 
  Briefcase, 
  GraduationCap, 
  User, 
  ChevronDown,
  Download,
  MapPin,
  Calendar,
  Flag,
  Languages,
  Users
} from 'lucide-react';

// --- USER DATA SECTION ---
const resumeData = {
  personalInfo: {
    name: "Rohit Soni",
    title: "Hospitality Professional | Captain",
    email: "rohitsoni420150@gmail.com",
    phone: "+91 8306877558",
    address: "Gali no. 7, shashtri colony, Ganeshpura road, Kota jn. -324002",
    location: "Kota, Rajasthan, India",
    // Ensure your image file is named exactly this and placed in the public folder
    photo: "IMG-20250216-WA0010.jpg", 
    bio: "To secure employment with a reputable company where I can utilize my skills and knowledge to the maximum and take the company to the next level.",
    social: {
      linkedin: "https://www.linkedin.com/in/rohit-soni-5a5115221"
    }
  },
  skills: [
    "Customer Service", "Team Coordination", "Problem Solving", 
    "Hospitality Management", "Time Management", "Order Management",
    "Interactive Skills", "Strong Communication", "Sales", 
    "Team Building", "Decision Making", "English Speaking"
  ],
  experience: [
    {
      id: 1,
      company: "Savanna Sky Lounge & Bar, Jaipur",
      role: "Captain",
      period: "Oct 2025 - Present", 
      description: "Supervising restaurant service and staff coordination. Ensuring high customer satisfaction and resolving issues. Managing orders, reservations, and overall service quality.",
      tags: ["Team Management", "Service Quality", "Reservations"]
    },
    {
      id: 2,
      company: "Miroh Restaurant, Jaipur",
      role: "Tr. Captain",
      period: "February 2025 - September 2025",
      description: "Assisted in supervising restaurant operations and staff coordination. Provided excellent customer service and handled guest requests. Managed order taking, billing, and service delivery efficiently. Ensured cleanliness and maintained service quality standards.",
      tags: ["Operations", "Billing", "Guest Service"]
    },
    {
      id: 3,
      company: "Tarkash Rooftop, Jaipur",
      role: "Sr. Steward",
      period: "Aug 2024 - Jan 2025",
      description: "Worked as Sr. Steward, focusing on growing management skills and personality development.",
      tags: ["Stewardship"]
    },
    {
      id: 4,
      company: "Stella Rooftop & Club, Kota",
      role: "Sr. Steward",
      period: "6 months Experience",
      description: "Worked as a Sr. Steward with full dedication and skill growth.",
      tags: ["Service"]
    },
    {
      id: 5,
      company: "Hotel Surya Plaza, Kota",
      role: "Sr. Steward",
      period: "August 2023-January2024 (6 Months Exp.)",
      description: "Gained foundational experience in hospitality service.",
      tags: []
    },
    {
      id: 6,
      company: "Hotel Lilac, Kota",
      role: "Steward",
      period: "2 Years Experience",
      description: "Hospitality service experience.",
      tags: []
    },
    {
      id: 7,
      company: "Readymade Store, Kota",
      role: "Salesman",
      period: "2 Years Experience",
      description: "Sales and customer interaction.",
      tags: ["Sales"]
    }
  ],
  education: [
    {
      id: 1,
      institution: "CBSE Board",
      degree: "Secondary Education",
      period: "Completed",
      details: "Secured 91.8%"
    }
  ],
  personalDetails: {
    dob: "09/05/2002",
    nationality: "Indian",
    religion: "Hindu",
    gender: "Male",
    father: "Mr Chandrapal Soni",
    mother: "Mrs Kiran Soni",
    languages: ["English", "Hindi"]
  }
};

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="text-xl font-bold text-slate-100 tracking-tighter">
          {resumeData.personalInfo.name.split(' ')[0]}<span className="text-emerald-400">.</span>
        </div>
        <div className="hidden md:flex space-x-8">
          {['Experience', 'Education', 'Details', 'Contact'].map((item) => (
            <button 
              key={item}
              onClick={() => scrollToSection(item.toLowerCase())}
              className="text-sm font-medium text-slate-300 hover:text-emerald-400 transition-colors"
            >
              {item}
            </button>
          ))}
        </div>
        <button 
          onClick={() => window.print()}
          className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full text-sm font-medium transition-colors"
        >
          <Download size={16} />
          <span>Resume</span>
        </button>
      </div>
    </nav>
  );
};

const Hero = () => {
  const [imgSrc, setImgSrc] = useState(resumeData.personalInfo.photo);

  // Fallback if image fails to load (e.g., file not found locally)
  const handleError = () => {
    // A professional placeholder if user's image is missing
    setImgSrc("https://ui-avatars.com/api/?name=Rohit+Soni&background=10b981&color=fff&size=512");
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 relative overflow-hidden bg-slate-900">
      {/* Background blobs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-700" />
      
      <div className="container mx-auto px-6 relative z-10 text-center md:text-left md:flex md:items-center md:justify-between">
        <div className="md:w-1/2 space-y-6">
          <div className="inline-block px-3 py-1 bg-slate-800 text-emerald-400 rounded-full text-sm font-medium border border-slate-700 mb-2">
            Open to Work
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-100 leading-tight">
            Hi, I'm <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">
              {resumeData.personalInfo.name}
            </span>
          </h1>
          <p className="text-xl text-slate-300 max-w-lg leading-relaxed font-light">
            {resumeData.personalInfo.title}
          </p>
          <p className="text-lg text-slate-500 max-w-lg">
            {resumeData.personalInfo.bio}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
             <button 
               onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
               className="px-8 py-3 bg-slate-100 text-slate-900 rounded-full font-semibold hover:bg-white transition-transform hover:scale-105"
             >
               Get in touch
             </button>
             <div className="flex items-center gap-4 justify-center">
               <a href={resumeData.personalInfo.social.linkedin} className="p-3 bg-slate-800 text-slate-300 rounded-full hover:bg-slate-700 hover:text-emerald-400 transition-colors">
                 <Linkedin size={20} />
               </a>
               <a href={`mailto:${resumeData.personalInfo.email}`} className="p-3 bg-slate-800 text-slate-300 rounded-full hover:bg-slate-700 hover:text-emerald-400 transition-colors">
                 <Mail size={20} />
               </a>
             </div>
          </div>
        </div>
        
        {/* Hero Visual - Updated for User Photo */}
        <div className="hidden md:block md:w-1/2 relative mt-8 md:mt-0">
           {/* Decorative Elements around photo */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[440px] bg-gradient-to-tr from-emerald-500 to-blue-500 rounded-2xl rotate-6 opacity-20 blur-xl"></div>
           
           {/* Photo Container */}
           <div className="relative w-[300px] h-[400px] mx-auto group">
              {/* Border/Frame */}
              <div className="absolute inset-0 bg-slate-800 rounded-2xl border-2 border-slate-700 shadow-2xl overflow-hidden group-hover:border-emerald-500/50 transition-colors duration-300">
                {/* Image */}
                <img 
                  src={imgSrc}
                  alt={resumeData.personalInfo.name}
                  onError={handleError}
                  className="w-full h-full object-cover object-top" // object-cover effectively crops to fill
                />
                
                {/* Overlay gradient for depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -right-6 bg-slate-800 p-4 rounded-xl border border-slate-700 shadow-xl flex items-center gap-3 animate-bounce delay-1000">
                  <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center text-emerald-400">
                    <User size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-bold">Role</p>
                    <p className="text-slate-200 font-bold">Captain</p>
                  </div>
              </div>
           </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-slate-500">
        <ChevronDown size={24} />
      </div>
    </section>
  );
};

const SectionHeader = ({ icon: Icon, title, subtitle }) => (
  <div className="mb-12">
    <div className="flex items-center gap-3 mb-2">
      <span className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
        <Icon size={20} />
      </span>
      <h2 className="text-2xl font-bold text-slate-100">{title}</h2>
    </div>
    {subtitle && <p className="text-slate-500 ml-11">{subtitle}</p>}
  </div>
);

const Skills = () => {
  return (
    <section className="py-20 bg-slate-900 border-b border-slate-800/50" id="skills">
      <div className="container mx-auto px-6">
        <h3 className="text-center text-slate-400 mb-8 uppercase tracking-widest text-sm font-semibold">Core Competencies</h3>
        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {resumeData.skills.map((skill, index) => (
            <span 
              key={index}
              className="px-5 py-3 bg-slate-800 text-slate-300 rounded-lg border border-slate-700 hover:border-emerald-500/50 hover:text-emerald-400 transition-colors cursor-default text-sm font-medium shadow-sm"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  return (
    <section className="py-24 bg-slate-950" id="experience">
      <div className="container mx-auto px-6 max-w-5xl">
        <SectionHeader icon={Briefcase} title="Work Experience" subtitle="My professional journey in hospitality." />
        
        <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-800 before:to-transparent">
          {resumeData.experience.map((exp, index) => (
            <div key={exp.id} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              {/* Timeline Dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-slate-950 bg-slate-800 group-hover:bg-emerald-500 transition-colors shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-500 group-hover:bg-white transition-colors" />
              </div>
              
              {/* Card */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-sm hover:shadow-emerald-500/5 hover:border-emerald-500/20 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
                  <h3 className="font-bold text-lg text-slate-100">{exp.role}</h3>
                  <span className="text-emerald-400 text-xs font-bold tracking-wide mt-1 sm:mt-0 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">{exp.period}</span>
                </div>
                <div className="text-slate-400 mb-4 font-medium flex items-center gap-2">
                  <Briefcase size={14} className="text-slate-500"/>
                  {exp.company}
                </div>
                <p className="text-slate-400 leading-relaxed text-sm mb-4">
                  {exp.description}
                </p>
                {exp.tags && exp.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/50">
                    {exp.tags.map(tag => (
                      <span key={tag} className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Education = () => {
  return (
    <section className="py-24 bg-slate-900" id="education">
      <div className="container mx-auto px-6 max-w-4xl">
        <SectionHeader icon={GraduationCap} title="Education" />
        
        <div className="grid gap-6">
          {resumeData.education.map((edu) => (
            <div key={edu.id} className="flex flex-col md:flex-row md:items-center justify-between bg-slate-800/50 p-6 rounded-2xl border border-slate-700 hover:border-emerald-500/30 transition-colors">
              <div>
                <h3 className="text-xl font-bold text-slate-100 mb-1">{edu.institution}</h3>
                <p className="text-slate-400 font-medium">{edu.degree}</p>
                {edu.details && <p className="text-emerald-400/80 text-sm mt-2 font-medium">{edu.details}</p>}
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <span className="inline-block px-3 py-1 bg-slate-900 text-slate-400 rounded-full text-sm font-mono border border-slate-800">
                  {edu.period}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PersonalDetails = () => {
  const { personalDetails } = resumeData;
  return (
    <section className="py-24 bg-slate-950" id="details">
      <div className="container mx-auto px-6 max-w-4xl">
        <SectionHeader icon={User} title="Personal Details" subtitle="Additional Information" />
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Card 1: Basic Info */}
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
             <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                   <span className="text-slate-500 flex items-center gap-2"><Calendar size={16}/> Date of Birth</span>
                   <span className="text-slate-200 font-medium">{personalDetails.dob}</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                   <span className="text-slate-500 flex items-center gap-2"><Flag size={16}/> Nationality</span>
                   <span className="text-slate-200 font-medium">{personalDetails.nationality}</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                   <span className="text-slate-500 flex items-center gap-2"><User size={16}/> Gender</span>
                   <span className="text-slate-200 font-medium">{personalDetails.gender}</span>
                </div>
                <div className="flex items-center justify-between">
                   <span className="text-slate-500 flex items-center gap-2"><Languages size={16}/> Languages</span>
                   <span className="text-slate-200 font-medium">{personalDetails.languages.join(", ")}</span>
                </div>
             </div>
          </div>

           {/* Card 2: Family & Religion */}
           <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
             <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                   <span className="text-slate-500 flex items-center gap-2"><Users size={16}/> Father's Name</span>
                   <span className="text-slate-200 font-medium">{personalDetails.father}</span>
                </div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                   <span className="text-slate-500 flex items-center gap-2"><Users size={16}/> Mother's Name</span>
                   <span className="text-slate-200 font-medium">{personalDetails.mother}</span>
                </div>
                <div className="flex items-center justify-between">
                   <span className="text-slate-500 flex items-center gap-2">Religion</span>
                   <span className="text-slate-200 font-medium">{personalDetails.religion}</span>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section className="py-24 bg-slate-900" id="contact">
      <div className="container mx-auto px-6 max-w-4xl text-center">
        <span className="inline-block p-4 rounded-2xl bg-emerald-500/10 text-emerald-400 mb-6">
          <Mail size={32} />
        </span>
        <h2 className="text-4xl font-bold text-white mb-6">Get In Touch</h2>
        <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
          I'm currently available for new opportunities. Feel free to reach out via phone or email.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mb-16">
          <a 
            href={`mailto:${resumeData.personalInfo.email}`}
            className="flex items-center gap-3 px-8 py-4 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full font-bold transition-all hover:scale-105"
          >
            <Mail size={18} />
            <span>Email Me</span>
          </a>
          <a 
            href={`tel:${resumeData.personalInfo.phone}`}
            className="flex items-center gap-3 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-bold transition-all border border-slate-700"
          >
             <Phone size={18} />
             <span>Call Now</span>
          </a>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 text-left border-t border-slate-800 pt-12">
           <div className="flex items-start gap-4">
             <div className="p-3 bg-slate-800 rounded-lg text-slate-400">
               <MapPin size={20} />
             </div>
             <div>
               <h4 className="text-slate-200 font-bold">Address</h4>
               <p className="text-slate-500">{resumeData.personalInfo.address}</p>
             </div>
           </div>
           
           <div className="flex items-start gap-4">
             <div className="p-3 bg-slate-800 rounded-lg text-slate-400">
               <User size={20} />
             </div>
             <div>
               <h4 className="text-slate-200 font-bold">Connect</h4>
               <div className="flex gap-4 mt-1">
                 <a href={resumeData.personalInfo.social.linkedin} className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1">
                   <Linkedin size={16}/> LinkedIn Profile
                 </a>
               </div>
             </div>
           </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 py-8 border-t border-slate-900">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} {resumeData.personalInfo.name}. All rights reserved.</p>
        <p className="mt-2 md:mt-0 flex items-center gap-1">
          Resume Website
        </p>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div className="bg-slate-900 min-h-screen text-slate-200 font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
      <Navigation />
      <Hero />
      <Skills />
      <Experience />
      <Education />
      <PersonalDetails />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;