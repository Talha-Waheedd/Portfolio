export default function Home() {
  return (
    <main>
      <section id="hero" className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <div className="animate-fade-in-up">
          <h2 style={{ color: 'var(--accent-color)', fontSize: '1.2rem', marginBottom: '1rem', fontWeight: '500' }}>Hi, my name is</h2>
          <h1 style={{ fontSize: 'clamp(40px, 8vw, 80px)', marginBottom: '1rem', color: '#fff' }}>Talha Waheed.</h1>
          <h1 style={{ fontSize: 'clamp(30px, 6vw, 60px)', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>I build AI-driven solutions.</h1>
          <p style={{ maxWidth: '600px', fontSize: '1.1rem', marginBottom: '2.5rem' }}>
            I'm a Computer Science graduate specializing in <strong>AI/ML engineering</strong>, <strong>data analytics</strong>, and <strong>Flutter mobile development</strong>. I enjoy architecting secure, scalable systems and building intelligent applications.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
      </section>

      <section id="about" className="container">
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--accent-color)' }}>01.</span> About Me
          <span style={{ height: '1px', background: 'var(--glass-border)', flexGrow: 1, marginLeft: '1rem' }}></span>
        </h2>
        <div className="glass-panel animate-fade-in-up delay-100">
          <p style={{ marginBottom: '1rem' }}>
            I am a passionate software engineer with a strong foundation in Artificial Intelligence and Machine Learning. My recent focus has been on building production-grade mobile platforms backed by sophisticated rule-based AI engines and secure backend architectures.
          </p>
          <p>
            Beyond coding, I've had the privilege of organizing tech events and instructing students in programming fundamentals, fostering a collaborative learning environment.
          </p>
        </div>
      </section>

      <section id="skills" className="container">
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--accent-color)' }}>02.</span> Technical Skills
          <span style={{ height: '1px', background: 'var(--glass-border)', flexGrow: 1, marginLeft: '1rem' }}></span>
        </h2>
        
        <div className="grid grid-cols-2 animate-fade-in-up delay-200">
          <div className="glass-panel">
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>AI / Machine Learning</h3>
            <div>
              <span className="badge">Python</span>
              <span className="badge">Scikit-learn</span>
              <span className="badge">Pandas</span>
              <span className="badge">NumPy</span>
              <span className="badge">AI Agents (Claude, Google)</span>
              <span className="badge">Microsoft Copilot</span>
            </div>
          </div>
          
          <div className="glass-panel">
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Frontend & Mobile</h3>
            <div>
              <span className="badge">Flutter</span>
              <span className="badge">Dart</span>
              <span className="badge">Android Studio</span>
              <span className="badge">HTML5</span>
              <span className="badge">CSS3</span>
              <span className="badge">Figma</span>
            </div>
          </div>
          
          <div className="glass-panel">
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Backend & Databases</h3>
            <div>
              <span className="badge">Firebase (Auth, Firestore, Storage)</span>
              <span className="badge">MySQL</span>
              <span className="badge">REST APIs</span>
              <span className="badge">Java</span>
              <span className="badge">C++</span>
              <span className="badge">C#</span>
            </div>
          </div>

          <div className="glass-panel">
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Tools & Concepts</h3>
            <div>
              <span className="badge">Git & GitHub</span>
              <span className="badge">Power BI</span>
              <span className="badge">OOP</span>
              <span className="badge">SDLC</span>
              <span className="badge">RBAC</span>
              <span className="badge">Secure Data Processing</span>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="container">
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--accent-color)' }}>03.</span> Featured Projects
          <span style={{ height: '1px', background: 'var(--glass-border)', flexGrow: 1, marginLeft: '1rem' }}></span>
        </h2>
        
        <div className="grid grid-cols-2 animate-fade-in-up delay-300">
          <div className="glass-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>Final Year Project</span>
              <a href="https://github.com/Talha-Waheedd/smartcare-fyp" target="_blank" rel="noreferrer" title="GitHub Repository">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              </a>
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>SmartCare — AI-Powered Health Assistant</h3>
            <p style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              A production-grade Android health platform with 3-role RBAC enforced at app and Firestore layers. Features a rule-based AI wellness engine, medication adherence system via FCM, and cloud health records.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="badge">Flutter</span>
              <span className="badge">Firebase</span>
              <span className="badge">Rule-Based AI</span>
            </div>
          </div>

          <div className="glass-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <span style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>Optimization Engine</span>
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Campus Planner — AI Timetable Generator</h3>
            <p style={{ marginBottom: '1.5rem', fontSize: '0.95rem' }}>
              A constraint-satisfaction scheduling engine designed to resolve multi-variable conflicts (rooms, instructors, time slots) for institutional timetables. Cuts scheduling time from days to minutes.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <span className="badge">Python</span>
              <span className="badge">Optimization Algorithms</span>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="container">
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--accent-color)' }}>04.</span> Experience
          <span style={{ height: '1px', background: 'var(--glass-border)', flexGrow: 1, marginLeft: '1rem' }}></span>
        </h2>
        
        <div className="glass-panel animate-fade-in-up delay-400" style={{ marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', alignItems: 'baseline', marginBottom: '0.5rem' }}>
            <h3 style={{ fontSize: '1.2rem' }}>Computer and Programming Instructor</h3>
            <span style={{ color: 'var(--text-muted)' }}>July 2025 — Present</span>
          </div>
          <p style={{ color: 'var(--accent-color)', marginBottom: '1rem', fontStyle: 'italic' }}>Bakhtawar Bhutto Institute of Information Technology</p>
          <ul style={{ paddingLeft: '1.5rem', listStyleType: 'square' }}>
            <li style={{ marginBottom: '0.5rem' }}>Delivered structured instruction in CS fundamentals and programming (Python, Java) to 30+ students per batch.</li>
            <li style={{ marginBottom: '0.5rem' }}>Designed curriculum covering SDLC, OOP concepts, and practical problem-solving.</li>
            <li>Mentored students in real-world project development from requirement analysis to debugging.</li>
          </ul>
        </div>

        <div className="glass-panel animate-fade-in-up delay-400">
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', alignItems: 'baseline', marginBottom: '0.5rem' }}>
            <h3 style={{ fontSize: '1.2rem' }}>Tech Event Organizer</h3>
            <span style={{ color: 'var(--text-muted)' }}>2023 — 2024</span>
          </div>
          <p style={{ color: 'var(--accent-color)', marginBottom: '1rem', fontStyle: 'italic' }}>Sukkur IBA University</p>
          <ul style={{ paddingLeft: '1.5rem', listStyleType: 'square' }}>
            <li>Coordinated 3+ university-wide technical events for 200+ attendees, managing logistics under tight constraints.</li>
          </ul>
        </div>
      </section>

      <section id="contact" className="container" style={{ textAlign: 'center', maxWidth: '600px', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'var(--accent-color)' }}>05. What's Next?</h2>
        <h3 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: '#fff' }}>Get In Touch</h3>
        <p style={{ marginBottom: '2.5rem' }}>
          I'm currently looking for new opportunities in AI/ML engineering and software development. Whether you have a question or just want to say hi, my inbox is always open!
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '2rem' }}>
          <a href="mailto:talhawaheed477@gmail.com" className="btn btn-primary">Say Hello</a>
          <a href="https://linkedin.com/in/talha-waheedd" target="_blank" rel="noreferrer" className="btn btn-outline">LinkedIn</a>
          <a href="https://github.com/Talha-Waheedd" target="_blank" rel="noreferrer" className="btn btn-outline">GitHub</a>
        </div>
        <p style={{ color: 'var(--text-muted)' }}>+92 310 5720727</p>
      </section>
    </main>
  );
}
