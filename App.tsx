import React, { useState, useEffect, useRef } from 'react';
import { personalInfo, experiences, projects, education, skills, achievements, codingProfiles } from './constants';
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon, LinkIcon, CodeIcon, LeetcodeIcon, ExternalLinkIcon } from './components/Icons';
import SplashScreen from './components/SplashScreen';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isAnimatingOut, setIsAnimatingOut] = useState(false);

  useEffect(() => {
    // Start fading out the splash screen after 1.5 seconds
    const animationTimer = setTimeout(() => {
      setIsAnimatingOut(true);
    }, 1500);

    // Remove the splash screen from the DOM after 2s total
    const loadTimer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => {
      clearTimeout(animationTimer);
      clearTimeout(loadTimer);
    };
  }, []);

  const [activeSection, setActiveSection] = useState<string>('experience');
  const sections = useRef<Map<string, HTMLElement | null>>(new Map());

  useEffect(() => {
    if (isLoading) return; // Don't run background animation while splash screen is visible
    const canvas = document.getElementById('neural-network-canvas') as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particlesArray: Particle[];

    const setCanvasDimensions = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    setCanvasDimensions();
    
    const mouse = {
        x: null as number | null,
        y: null as number | null,
    };

    const handleMouseMove = (event: MouseEvent) => {
        mouse.x = event.x;
        mouse.y = event.y;
    };
    window.addEventListener('mousemove', handleMouseMove);

    const handleMouseOut = () => {
        mouse.x = null;
        mouse.y = null;
    };
    window.addEventListener('mouseout', handleMouseOut);

    class Particle {
      x: number;
      y: number;
      directionX: number;
      directionY: number;
      size: number;
      baseSize: number;
      color: string;

      constructor(x: number, y: number, directionX: number, directionY: number, size: number) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.baseSize = size;
        this.color = 'rgba(103, 232, 249, 0.6)';
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        ctx.fill();
      }

      update() {
        if (this.x > canvas.width || this.x < 0) {
          this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
          this.directionY = -this.directionY;
        }

        // mouse interactivity
        let dx = mouse.x ? mouse.x - this.x : null;
        let dy = mouse.y ? mouse.y - this.y : null;
        
        if (dx !== null && dy !== null) {
            let distance = Math.sqrt(dx * dx + dy * dy);
            let pushRadius = 80;
            if (distance < pushRadius) {
                // push away
                this.x -= dx/distance * 1.5;
                this.y -= dy/distance * 1.5;
                // grow particle
                if(this.size < this.baseSize * 2.5) {
                    this.size += 0.5;
                }
            } else if (this.size > this.baseSize) {
                // shrink back to normal
                this.size -= 0.1;
            }
        } else if (this.size > this.baseSize) {
            this.size -= 0.1;
        }
        
        if(this.size < this.baseSize) this.size = this.baseSize;


        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
      }
    }

    const init = () => {
      particlesArray = [];
      const numberOfParticles = (canvas.height * canvas.width) / 9000;
      for (let i = 0; i < numberOfParticles; i++) {
        const size = (Math.random() * 1.5) + 1;
        const x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        const y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        const directionX = (Math.random() * .4) - .2;
        const directionY = (Math.random() * .4) - .2;
        particlesArray.push(new Particle(x, y, directionX, directionY, size));
      }
    };

    const connect = () => {
      let opacityValue = 1;
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x)) +
            ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
          if (distance < (canvas.width / 7) * (canvas.height / 7)) {
            opacityValue = 1 - (distance / 20000);
            ctx.strokeStyle = `rgba(103, 232, 249, ${opacityValue * 0.3})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    };
    
    let animationFrameId: number;
    const animate = () => {
      ctx.fillStyle = '#172554'; // Tailwind's blue-950
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
      }
      connect();
      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
        setCanvasDimensions();
        init();
    };
    
    window.addEventListener('resize', handleResize);
    
    init();
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -70% 0px' }
    );

    const sectionIds = ['experience', 'projects', 'skills'];
    sectionIds.forEach(id => {
      const el = document.getElementById(id);
      if(el) {
          sections.current.set(id, el);
          observer.observe(el);
      }
    });

    return () => {
      sectionIds.forEach(id => {
        const el = sections.current.get(id);
        if(el) observer.unobserve(el);
      });
    };
  }, [isLoading]);

  useEffect(() => {
    if (isLoading) return;
    const animatedElements = document.querySelectorAll('.scroll-target');
    if (!window.IntersectionObserver) {
      animatedElements.forEach(el => {
        if (el instanceof HTMLElement) el.style.opacity = '1';
      });
      return;
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in-up');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });

    animatedElements.forEach((el) => {
      if (el instanceof HTMLElement) {
        el.style.opacity = '0';
      }
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isLoading]);

  const navItems = [
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
  ];

  const handleNavClick = (id: string) => {
    const targetElement = document.getElementById(id);
    if (!targetElement) return;

    // Calculate target position, respecting CSS scroll-margin-top
    const scrollMargin = parseInt(window.getComputedStyle(targetElement).scrollMarginTop, 10);
    const targetY = targetElement.getBoundingClientRect().top + window.pageYOffset - scrollMargin;

    const duration = 800; // Duration in milliseconds
    const startY = window.pageYOffset;
    const distance = targetY - startY;
    let startTime: number | null = null;

    // Ease-in-out cubic easing function for a smooth acceleration/deceleration
    const easeInOutCubic = (t: number) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const animation = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        const easedProgress = easeInOutCubic(progress);
        
        window.scrollTo(0, startY + distance * easedProgress);

        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    };

    requestAnimationFrame(animation);
  };

  if (isLoading) {
    return (
      <div className={isAnimatingOut ? 'animate-fade-out' : 'animate-fade-in'}>
        <SplashScreen />
      </div>
    );
  }

  return (
    <div className="min-h-screen text-slate-300 font-sans leading-relaxed animate-fade-in">
      <div className="max-w-screen-xl mx-auto p-4 md:p-8 lg:p-12 lg:flex lg:justify-between lg:gap-16">
        
        {/* Left Fixed Panel */}
        <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-12">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-200">
              Aman <span className="text-cyan-300">Kumar</span>
            </h1>
            <h2 className="mt-3 text-lg sm:text-xl font-medium tracking-tight text-slate-200">{personalInfo.title}</h2>
            <p className="mt-4 max-w-xs leading-normal text-slate-300">
              I build robust and scalable applications, turning complex problems into elegant software solutions.
            </p>
            <nav className="hidden lg:block mt-16" aria-label="In-page navigation">
              <ul className="w-max">
                {navItems.map(item => (
                  <li key={item.id}>
                    <button onClick={() => handleNavClick(item.id)} className="group flex items-center py-3">
                      <span className={`nav-indicator mr-4 h-px w-8 bg-slate-500 transition-all group-hover:w-16 group-hover:bg-cyan-300 ${activeSection === item.id ? 'w-16 bg-cyan-300' : ''}`}></span>
                      <span className={`nav-text text-xs font-bold uppercase tracking-widest text-slate-400 group-hover:text-cyan-300 ${activeSection === item.id ? 'text-cyan-300' : ''}`}>
                        {item.label}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <ul className="flex items-center mt-8 space-x-5" aria-label="Social media">
            <li><a href={`mailto:${personalInfo.email}`} className="block hover:text-cyan-300 transition-colors"><span className="sr-only">Email</span><MailIcon /></a></li>
            <li><a href={`tel:${personalInfo.phone}`} className="block hover:text-cyan-300 transition-colors"><span className="sr-only">Phone</span><PhoneIcon /></a></li>
            <li><a href={personalInfo.links.github} target="_blank" rel="noreferrer" className="block hover:text-cyan-300 transition-colors"><span className="sr-only">GitHub</span><GithubIcon /></a></li>
            <li><a href={personalInfo.links.linkedin} target="_blank" rel="noreferrer" className="block hover:text-cyan-300 transition-colors"><span className="sr-only">LinkedIn</span><LinkedinIcon /></a></li>
          </ul>
        </header>

        {/* Right Scrollable Content */}
        <main className="pt-12 lg:pt-0 lg:w-1/2 lg:py-12">
          <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Work experience">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-8 lg:hidden scroll-target">Experience</h3>
            <div className="relative border-l-2 border-cyan-400/20">
              {experiences.map((exp, index) => (
                <div key={index} className="mb-12 scroll-target group" style={{animationDelay: `${index * 100}ms`}}>
                  <div className="absolute w-4 h-4 bg-slate-700 rounded-full mt-1.5 -left-2 border border-cyan-400/80 group-hover:bg-cyan-300 transition-colors duration-300 group-hover:shadow-[0_0_15px_3px_rgba(103,232,249,0.5)]"></div>
                  <div className="pl-8 relative">
                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-sky-950/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]"></div>
                    <div className="relative">
                      <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">{exp.period}</header>
                      <div>
                        <h3 className="font-medium leading-snug text-slate-200">
                          <span className="inline-block font-bold text-lg">{exp.role}</span>
                          <span className="text-slate-400"> · </span>
                          <span className="inline-block font-bold text-lg text-cyan-300">{exp.company}</span>
                        </h3>
                        <p className="mt-2 text-sm leading-normal text-slate-300">{exp.location}</p>
                      </div>
                      <ul className="mt-4 list-disc list-inside space-y-2">
                        {exp.points.map((point, i) => <li key={i} className="text-slate-300">{point}</li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Selected projects">
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-8 lg:hidden scroll-target">Projects</h3>
            <div className="relative border-l-2 border-cyan-400/20">
              {projects.map((proj, index) => (
                 <div key={index} className="mb-12 scroll-target group" style={{animationDelay: `${index * 100}ms`}}>
                   <div className="absolute w-4 h-4 bg-slate-700 rounded-full mt-1.5 -left-2 border border-cyan-400/80 group-hover:bg-cyan-300 transition-colors duration-300 group-hover:shadow-[0_0_15px_3px_rgba(103,232,249,0.5)]"></div>
                   <div className="pl-8 relative">
                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-sky-950/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]"></div>
                    <div className="relative">
                      <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-400">{proj.period}</header>
                      <h3 className="font-medium leading-snug text-cyan-300 text-lg font-bold">
                        {proj.name}
                      </h3>
                      <p className="mt-2 text-sm leading-normal text-slate-300">{proj.description}</p>
                       <ul className="mt-2 flex flex-wrap" aria-label="Technologies used">
                          {proj.tech.map((t, i) => (
                            <li key={i} className="mr-1.5 mt-2">
                              <div className="flex items-center rounded-full bg-cyan-400/10 px-3 py-1 text-xs font-medium leading-5 text-cyan-300">{t}</div>
                            </li>
                          ))}
                        </ul>
                        <div className="mt-4 flex items-center space-x-4">
                            {proj.link && (
                                <a href={proj.link} target="_blank" rel="noreferrer" className="flex items-center text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors">
                                    <GithubIcon className="h-5 w-5 mr-1.5" />
                                    Source
                                </a>
                            )}
                            {proj.demoLink && (
                                <a href={proj.demoLink} target="_blank" rel="noreferrer" className="flex items-center text-sm font-medium text-slate-300 hover:text-cyan-300 transition-colors">
                                    <ExternalLinkIcon className="h-5 w-5 mr-1.5" />
                                    Live Demo
                                </a>
                            )}
                        </div>
                    </div>
                   </div>
                </div>
              ))}
            </div>
          </section>
          
          <section id="skills" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24 scroll-target" aria-label="Technical Skills" style={{animationDelay: '200ms'}}>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-8">Skills</h3>
            {skills.map((skillCategory, index) => (
              <div key={index} className="mb-8">
                <h4 className="font-bold text-cyan-300">{skillCategory.category}</h4>
                <div className="flex flex-wrap mt-2">
                  {skillCategory.items.map((item, i) => (
                    <div key={i} className="m-1 bg-cyan-400/10 text-cyan-300 text-sm font-medium px-3 py-1.5 rounded-md">{item}</div>
                  ))}
                </div>
              </div>
            ))}
          </section>

          <section id="education" className="mb-16 scroll-target" aria-label="Education" style={{animationDelay: '300ms'}}>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-8">Education</h3>
            <div className="rounded-md p-6 bg-sky-950/50">
              <p className="text-lg font-semibold text-cyan-300">{education.degree}</p>
              <p className="text-slate-300">{education.university}</p>
              <p className="text-slate-400 text-sm mt-1">{education.period} · {education.location}</p>
            </div>
          </section>

           <section id="achievements" className="mb-16 scroll-target" aria-label="Achievements" style={{animationDelay: '400ms'}}>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-8">Achievements</h3>
            <ul className="list-disc list-inside space-y-3">
              {achievements.map((ach, i) => <li key={i} className="text-slate-300">{ach}</li>)}
            </ul>
          </section>

          <section id="coding-profiles" className="scroll-target" aria-label="Coding Profiles" style={{animationDelay: '500ms'}}>
            <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-8">Coding Profiles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {codingProfiles.map((profile, i) => (
                <a key={i} href={profile.link} target="_blank" rel="noreferrer" className="flex items-center space-x-3 p-4 rounded-md bg-sky-950/50 hover:bg-sky-950 transition-colors">
                  {profile.name === 'LeetCode' ? <LeetcodeIcon /> : profile.name === 'Codechef' ? <CodeIcon /> : <GithubIcon />}
                  <div>
                    <p className="font-semibold text-slate-200">{profile.name}</p>
                    <p className="text-sm text-cyan-400">{profile.handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default App;