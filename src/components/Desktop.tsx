import React, { useState, useCallback } from 'react';
import Taskbar from './Taskbar';
import StartMenu from './StartMenu';
import Window from './Window';
import DesktopIcon from './DesktopIcon';
import { WindowData } from '../types/Window';
import '../styles/Desktop.css';

const Desktop: React.FC = () => {
  const [windows, setWindows] = useState<WindowData[]>([]);
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [nextZIndex, setNextZIndex] = useState(1000);

  const openWindow = useCallback((id: string, title: string, content: React.ReactNode) => {
    const existingWindow = windows.find(w => w.id === id);
    if (existingWindow) {
      bringToFront(id);
      return;
    }

    const newWindow: WindowData = {
      id,
      title,
      content,
      isMinimized: false,
      zIndex: nextZIndex,
      position: {
        x: Math.random() * 200 + 100,
        y: Math.random() * 100 + 50
      },
      size: { width: 600, height: 400 }
    };

    setWindows(prev => [...prev, newWindow]);
    setNextZIndex(prev => prev + 1);
  }, [windows, nextZIndex]);

  const closeWindow = useCallback((id: string) => {
    setWindows(prev => prev.filter(w => w.id !== id));
  }, []);

  const minimizeWindow = useCallback((id: string) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, isMinimized: !w.isMinimized } : w
    ));
  }, []);

  const bringToFront = useCallback((id: string) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, zIndex: nextZIndex } : w
    ));
    setNextZIndex(prev => prev + 1);
  }, [nextZIndex]);

  const updateWindowPosition = useCallback((id: string, position: { x: number; y: number }) => {
    setWindows(prev => prev.map(w => 
      w.id === id ? { ...w, position } : w
    ));
  }, []);

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/resume.pdf';
    link.download = 'Prafful_Agrawal_Resume.pdf';
    link.onerror = () => {
      alert('Error: Resume file not found. Please ensure resume.pdf is in the public directory.');
    };
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const desktopIcons = [
    { id: 'about', label: 'About Me', icon: '👤', action: () => openWindow('about', 'About Prafful Agrawal', <AboutContent />) },
    { id: 'skills', label: 'Skills', icon: '🛠️', action: () => openWindow('skills', 'Technical Skills', <SkillsContent />) },
    { id: 'education', label: 'Education', icon: '🎓', action: () => openWindow('education', 'Education', <EducationContent />) },
    { id: 'experience', label: 'Experience', icon: '💼', action: () => openWindow('experience', 'Work Experience', <ExperienceContent />) },
    { id: 'projects', label: 'Projects', icon: '📁', action: () => openWindow('projects', 'My Projects', <ProjectsContent />) },
    { id: 'contact', label: 'Contact', icon: '📧', action: () => openWindow('contact', 'Contact Information', <ContactContent />) },
    { id: 'resume', label: 'Resume', icon: '📄', action: downloadResume },
  ];

  return (
    <div className={`desktop ${isDarkMode ? 'dark-mode' : ''}`} onClick={() => setIsStartMenuOpen(false)}>
      <div className="desktop-background">
        <div className="desktop-icons">
          {desktopIcons.map((icon, index) => (
            <DesktopIcon
              key={icon.id}
              {...icon}
              position={{ x: 20, y: 20 + index * 80 }}
            />
          ))}
        </div>

        {windows.map(window => (
          <Window
            key={window.id}
            {...window}
            onClose={() => closeWindow(window.id)}
            onMinimize={() => minimizeWindow(window.id)}
            onFocus={() => bringToFront(window.id)}
            onMove={(position) => updateWindowPosition(window.id, position)}
          />
        ))}

        <StartMenu
          isOpen={isStartMenuOpen}
          onClose={() => setIsStartMenuOpen(false)}
          onOpenWindow={openWindow}
          isDarkMode={isDarkMode}
        />
      </div>

      <Taskbar
        windows={windows}
        onStartClick={() => setIsStartMenuOpen(!isStartMenuOpen)}
        onWindowClick={(id) => {
          minimizeWindow(id);
          bringToFront(id);
        }}
        isStartMenuOpen={isStartMenuOpen}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />
    </div>
  );
};

// Content Components
const AboutContent: React.FC = () => (
  <div className="window-content">
    <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
      <div style={{ 
        width: '80px', 
        height: '80px', 
        borderRadius: '50%', 
        background: 'linear-gradient(135deg, #3A6EA5, #63A35C)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '32px',
        color: 'white',
        fontWeight: 'bold',
        marginRight: '20px'
      }}>
        PA
      </div>
      <div>
        <h2 style={{ color: '#0a246a', marginBottom: '5px' }}>Prafful Agrawal</h2>
        <p style={{ color: '#666', fontSize: '12px' }}>AI/ML Engineer & Data Science Student</p>
      </div>
    </div>
    <p style={{ lineHeight: '1.4', marginBottom: '15px' }}>
      Welcome to my digital workspace! I'm a passionate AI/ML engineer and data science student 
      currently pursuing B.Tech in Artificial Intelligence and Data Science at MITS, Gwalior.
    </p>
    <p style={{ lineHeight: '1.4', marginBottom: '15px' }}>
      I specialize in machine learning, data analytics, and AI-driven solutions using Python, 
      scikit-learn, PyTorch, and modern ML frameworks. My goal is to build intelligent systems 
      that solve real-world problems.
    </p>
    <p style={{ lineHeight: '1.4' }}>
      Currently interning at Young Thames LLP as a Data Science Intern. Feel free to explore my 
      projects and experience using the desktop icons or the Start menu!
    </p>
  </div>
);

const SkillsContent: React.FC = () => (
  <div className="window-content">
    <h3 style={{ color: '#0a246a', marginBottom: '15px' }}>Technical Skills</h3>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
      <div>
        <h4 style={{ color: '#316ac5', marginBottom: '8px' }}>Languages</h4>
        <ul style={{ listStyle: 'none', paddingLeft: '0' }}>
          {['Python', 'SQL', 'Java', 'TypeScript', 'JavaScript'].map(skill => (
            <li key={skill} style={{ padding: '2px 0', borderLeft: '3px solid #63A35C', paddingLeft: '8px', marginBottom: '4px' }}>
              {skill}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 style={{ color: '#316ac5', marginBottom: '8px' }}>Tools</h4>
        <ul style={{ listStyle: 'none', paddingLeft: '0' }}>
          {['AWS', 'Git', 'Jupyter', 'MySQL', 'Power BI'].map(skill => (
            <li key={skill} style={{ padding: '2px 0', borderLeft: '3px solid #63A35C', paddingLeft: '8px', marginBottom: '4px' }}>
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </div>
    <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
      <div>
        <h4 style={{ color: '#316ac5', marginBottom: '8px' }}>Frameworks</h4>
        <ul style={{ listStyle: 'none', paddingLeft: '0' }}>
          {['Pandas', 'NumPy', 'Scikit-learn', 'PyTorch', 'LangChain', 'FastAPI'].map(skill => (
            <li key={skill} style={{ padding: '2px 0', borderLeft: '3px solid #63A35C', paddingLeft: '8px', marginBottom: '4px' }}>
              {skill}
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h4 style={{ color: '#316ac5', marginBottom: '8px' }}>AI/ML</h4>
        <ul style={{ listStyle: 'none', paddingLeft: '0' }}>
          {['Machine Learning', 'EDA', 'Data Visualization', 'Multimodal AI', 'RAG'].map(skill => (
            <li key={skill} style={{ padding: '2px 0', borderLeft: '3px solid #63A35C', paddingLeft: '8px', marginBottom: '4px' }}>
              {skill}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

const EducationContent: React.FC = () => (
  <div className="window-content">
    <h3 style={{ color: '#0a246a', marginBottom: '15px' }}>Education</h3>
    <div style={{ borderLeft: '2px solid #3A6EA5', paddingLeft: '15px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h4 style={{ color: '#316ac5', marginBottom: '5px' }}>B.Tech in Artificial Intelligence and Data Science</h4>
        <p style={{ color: '#666', fontSize: '10px', marginBottom: '8px' }}>Madhav Institute of Technology and Science, Gwalior • 2022 – 2026</p>
        <p style={{ marginBottom: '8px', fontWeight: 'bold' }}>CGPA: 7.2/10.0</p>
        <div>
          <h5 style={{ color: '#316ac5', marginBottom: '5px', fontSize: '11px' }}>Relevant Coursework:</h5>
          <p style={{ lineHeight: '1.4', fontSize: '11px' }}>
            Data Structures, Algorithms, Machine Learning, Database Systems, Data Analytics, Statistics
          </p>
        </div>
      </div>
    </div>
    <div style={{ marginTop: '20px', padding: '12px', background: '#e8f4f8', border: '1px solid #b8d4e3', borderRadius: '2px' }}>
      <p style={{ fontSize: '11px', lineHeight: '1.4' }}>
        🎓 <strong>Academic Focus:</strong> Specializing in AI/ML algorithms, data science methodologies, 
        and statistical analysis with hands-on experience in real-world projects and internships.
      </p>
    </div>
  </div>
);

const ExperienceContent: React.FC = () => (
  <div className="window-content">
    <h3 style={{ color: '#0a246a', marginBottom: '15px' }}>Work Experience</h3>
    <div style={{ borderLeft: '2px solid #3A6EA5', paddingLeft: '15px' }}>
      <div style={{ marginBottom: '20px' }}>
        <h4 style={{ color: '#316ac5', marginBottom: '5px' }}>Data Science Intern</h4>
        <p style={{ color: '#666', fontSize: '10px', marginBottom: '8px' }}>Young Thames LLP • Apr 2025 – Jul 2025</p>
        <ul style={{ paddingLeft: '15px', lineHeight: '1.4' }}>
          <li>Developed ML models and data pipelines in Google Colab, including CNN OCR for PDF text extraction, achieving 90% accuracy in data processing</li>
          <li>Analyzed CRM and public datasets, creating JSON outputs and visualizations to drive data-informed decisions for the Gen-goodwill project</li>
          <li>Fine-tuned language models for chatbot automation and designed scalable system architectures with API integrations for AI-driven projects</li>
        </ul>
      </div>
    </div>
    <div style={{ marginTop: '20px', padding: '12px', background: '#e8f4f8', border: '1px solid #b8d4e3', borderRadius: '2px' }}>
      <h4 style={{ color: '#316ac5', marginBottom: '8px', fontSize: '12px' }}>Achievements & Leadership</h4>
      <ul style={{ paddingLeft: '15px', lineHeight: '1.4', fontSize: '11px' }}>
        <li><strong>Management Head, Science Club, MITS</strong> (2024–2025)</li>
        <li><strong>Data Analytics with Python, NPTEL Certified</strong> (2025)</li>
        <li><strong>LeetCode/GeeksForGeeks:</strong> 300+ questions solved, demonstrating strong problem-solving skills</li>
      </ul>
    </div>
  </div>
);

const ProjectsContent: React.FC = () => (
  <div className="window-content">
    <h3 style={{ color: '#0a246a', marginBottom: '15px' }}>Featured Projects</h3>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      {[
        {
          name: 'Telecom Churn Prediction',
          period: 'Oct 2024 – Nov 2024',
          tech: 'Python, Scikit-learn, Power BI',
          description: 'Built a machine learning pipeline to predict telecom customer churn with 88.7% ROC-AUC using Python and scikit-learn. Created an interactive Power BI dashboard to visualize churn risks and key predictors for business insights.',
          github: 'https://github.com/Prafful1505/telecom-churn'
        },
        {
          name: 'Image-Based QA with RAG',
          period: 'Dec 2024 – Jan 2025',
          tech: 'Python, Tesseract OCR, LangChain',
          description: 'Developed a generative AI system for image-based Q&A, achieving 80% answer accuracy using Python, Tesseract OCR, and LangChain. Optimized retrieval with RAG and MiniLM embeddings through exploratory data analysis.',
          github: 'https://github.com/Prafful1505/image_qa_rag'
        },
        {
          name: 'Media & Entertainment Stock Analysis Dashboard',
          period: 'Feb 2025 – Mar 2025',
          tech: 'Power BI, DAX, SQL',
          description: 'Built Power BI dashboards to track stock performance and KPIs for major media firms; modeled multi-source datasets (daily prices, financials, calendar) using a star-schema for efficient reporting. Developed DAX measures for moving averages, returns, and ratios; integrated dynamic slicers and filters for analysis by sector, company, and time period. Automated ETL for data cleansing and transformation, ensuring analytics accuracy and consistency. Presented findings with KPI cards, visualizations, and comparative tables for actionable business insights.',
          github: 'https://github.com/Prafful1505/stock-analysis-dashboard'
        },
        {
          name: 'Multimodal Language Assistant',
          period: 'Mar 2025 – May 2025',
          tech: 'Python, Whisper, GROQ API, Gradio',
          description: 'Built an AI assistant for language practice, achieving 85% feedback relevance using Python, Whisper, and GROQ API. Designed a Gradio interface for audio/text input, validated through quantitative analysis.',
          github: 'https://github.com/Prafful1505/MultimodalLanguageLearningAssistant'
        }
      ].map(project => (
        <div key={project.name} style={{ 
          border: '1px solid #9c9c9c', 
          padding: '12px', 
          background: '#f8f8f8',
          borderRadius: '2px'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '5px' }}>
            <h4 style={{ color: '#316ac5', margin: 0 }}>{project.name}</h4>
            {project.github && (
              <span style={{ fontSize: '10px', color: '#666', fontStyle: 'italic' }}>GitHub</span>
            )}
          </div>
          <p style={{ color: '#666', fontSize: '10px', marginBottom: '5px' }}>{project.period}</p>
          <p style={{ color: '#666', fontSize: '10px', marginBottom: '8px', fontWeight: 'bold' }}>{project.tech}</p>
          <p style={{ lineHeight: '1.4', fontSize: '11px', marginBottom: '8px' }}>{project.description}</p>
          {project.github && (
            <button className="xp-button" style={{ fontSize: '10px' }} onClick={() => window.open(project.github, '_blank')}>
              View on GitHub
            </button>
          )}
        </div>
      ))}
    </div>
  </div>
);

const ContactContent: React.FC = () => (
  <div className="window-content">
    <h3 style={{ color: '#0a246a', marginBottom: '15px' }}>Get In Touch</h3>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
      <div>
        <h4 style={{ color: '#316ac5', marginBottom: '10px' }}>Contact Information</h4>
        <div style={{ lineHeight: '1.6' }}>
          <p>📧 <strong>Email:</strong> aprafful15@gmail.com</p>
          <p>📱 <strong>Phone:</strong> +91 7879059862</p>
          <p>📍 <strong>Location:</strong> Gwalior, India</p>
          <p>🎓 <strong>Institution:</strong> MITS, Gwalior</p>
        </div>
      </div>
      <div>
        <h4 style={{ color: '#316ac5', marginBottom: '10px' }}>Professional Links</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button className="xp-button" onClick={() => window.open('https://www.linkedin.com/in/prafful-agrawal-b6b085293/', '_blank')}>
            LinkedIn Profile
          </button>
          <button className="xp-button" onClick={() => window.open('https://github.com/Prafful1505', '_blank')}>
            GitHub Profile
          </button>
          <button className="xp-button" onClick={() => window.open('mailto:aprafful15@gmail.com', '_blank')}>
            Send Email
          </button>
        </div>
      </div>
    </div>
    <div style={{ marginTop: '20px', padding: '12px', background: '#e8f4f8', border: '1px solid #b8d4e3', borderRadius: '2px' }}>
      <p style={{ fontSize: '11px', lineHeight: '1.4' }}>
        💡 <strong>Let's collaborate!</strong> I'm always interested in discussing new opportunities in 
        AI/ML, data science projects, research collaborations, or internship opportunities. 
        Currently seeking full-time opportunities in AI/ML engineering and data science roles.
      </p>
    </div>
  </div>
);

export default Desktop;