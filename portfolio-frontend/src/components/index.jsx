import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Code, Server, Database, Globe, Shield, ShoppingCart, Zap, ChevronDown, ChevronUp, Mail, Phone, MapPin } from 'lucide-react';
import { api } from '../api';

const GITHUB_URL = 'https://github.com/raja122-ui';
const LINKEDIN_URL = 'https://linkedin.com/in/raja-durlsai-19636a367?trk=universal-search-primary-result';

const MY_INFO = {
  name: 'Rajadurai',
  email: 'rajaduraig0008@gmail.com',
  mobile: '+91 9360123836',
  location: 'Tamil Nadu , Thoothukudi , Sathankulam'
};

const MatrixRain = () => {
  const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ';
  
  useEffect(() => {
    const canvas = document.getElementById('matrix-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const columns = Math.floor(canvas.width / 20);
    const drops = Array(columns).fill(1);
    
    const draw = () => {
      ctx.fillStyle = 'rgba(5, 5, 8, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      ctx.fillStyle = '#00ff41';
      ctx.font = '15px monospace';
      
      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(char, i * 20, drops[i] * 20);
        
        if (drops[i] * 20 > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };
    
    const interval = setInterval(draw, 50);
    window.addEventListener('resize', () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    });
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('resize', () => {});
    };
  }, []);
  
  return <canvas id="matrix-canvas" className="matrix-rain" />;
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
    >
      <div className="nav-container">
        <motion.div 
          className="nav-logo"
          whileHover={{ scale: 1.1 }}
          onClick={() => scrollTo('hero')}
        >
          <span className="logo-bracket">[</span>
          <span className="logo-text">RAJA</span>
          <span className="logo-bracket">]</span>
        </motion.div>
        
        <div className="nav-links">
          {['home', 'about', 'skills', 'services', 'reviews', 'contact'].map((item) => (
            <motion.button
              key={item}
              onClick={() => scrollTo(item)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="nav-prefix">./</span>
              {item}
            </motion.button>
          ))}
        </div>
        
        <div className="nav-socials">
          <motion.a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, color: '#00ff41' }}
          >
            <Code size={20} />
          </motion.a>
          <motion.a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, color: '#0abdc6' }}
          >
            <Globe size={20} />
          </motion.a>
        </div>
      </div>
    </motion.nav>
  );
};

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'Full Stack Developer & E-Commerce Specialist';
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, []);
  
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };
  
  return (
    <section id="hero" className="hero-section">
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="terminal">
            <div className="terminal-header">
              <div className="terminal-dot red"></div>
              <div className="terminal-dot yellow"></div>
              <div className="terminal-dot green"></div>
            </div>
            <div className="terminal-content">
              <p className="terminal-line">
                <span className="terminal-prompt">root@portfolio:~$</span>
                <span className="terminal-command"> whoami</span>
              </p>
              <h1 className="hero-title">
                <span className="gradient-text">RAJA</span>
                <span className="hero-subtitle">DURAI</span>
              </h1>
              <p className="terminal-line terminal-output">
                {typedText}
                <span className="typing-cursor"></span>
              </p>
              <p className="terminal-line" style={{ marginTop: '1rem' }}>
                <span className="terminal-prompt">root@portfolio:~$</span>
                <span className="terminal-cursor"> _</span>
              </p>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="hero-buttons"
        >
          <motion.button 
            className="btn"
            onClick={() => scrollTo('contact')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Terminal size={18} /> Hire_Me
          </motion.button>
          <motion.button 
            className="btn btn-secondary"
            onClick={() => scrollTo('projects')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Code size={18} /> View_Projects
          </motion.button>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="hero-stats"
        >
          <div className="stat-item">
            <span className="stat-number">50</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">30</span>
            <span className="stat-label">Clients</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">3</span>
            <span className="stat-label">Years Exp</span>
          </div>
        </motion.div>
      </div>
      
      <div className="hero-decoration">
        <div className="corner top-left"></div>
        <div className="corner top-right"></div>
        <div className="corner bottom-left"></div>
        <div className="corner bottom-right"></div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          &lt;About /&gt;
        </motion.h2>
        
        <div className="about-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="about-content"
          >
            <div className="terminal">
              <div className="terminal-header">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
              </div>
              <div className="terminal-content">
                <p className="terminal-line">
                  <span className="comment"># About Me</span>
                </p>
                <p className="terminal-line">
                  <span className="keyword">const</span> developer = {'{'}
                </p>
                <p className="terminal-line indent">
                  name: <span className="string">'Rajadurai'</span>,
                </p>
                <p className="terminal-line indent">
                  role: <span className="string">'Full Stack Developer'</span>,
                </p>
                <p className="terminal-line indent">
                  passion: <span className="string">'E-Commerce Solutions'</span>,
                </p>
                <p className="terminal-line indent">
                  status: <span className="string">'available_for_hire'</span>
                </p>
                <p className="terminal-line">{'}'}</p>
                <p className="terminal-line" style={{ marginTop: '1rem' }}>
                  <span className="comment"># Contact Info</span>
                </p>
                <p className="terminal-line indent">
                  <span className="method">email</span>: <span className="string">'{MY_INFO.email}'</span>
                </p>
                <p className="terminal-line indent">
                  <span className="method">mobile</span>: <span className="string">'{MY_INFO.mobile}'</span>
                </p>
                <p className="terminal-line indent">
                  <span className="method">location</span>: <span className="string">'{MY_INFO.location}'</span>
                </p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-cards"
          >
            <motion.div 
              className="contact-card"
              whileHover={{ scale: 1.02, borderColor: '#00ff41' }}
            >
              <Mail size={24} className="contact-card-icon" />
              <div>
                <h4>Email</h4>
                <p>{MY_INFO.email}</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="contact-card"
              whileHover={{ scale: 1.02, borderColor: '#00ff41' }}
            >
              <Phone size={24} className="contact-card-icon" />
              <div>
                <h4>Mobile</h4>
                <p>{MY_INFO.mobile}</p>
              </div>
            </motion.div>
            
            <motion.div 
              className="contact-card"
              whileHover={{ scale: 1.02, borderColor: '#00ff41' }}
            >
              <MapPin size={24} className="contact-card-icon" />
              <div>
                <h4>Location</h4>
                <p>{MY_INFO.location}</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const [openCategory, setOpenCategory] = useState(null);
  
  const skills = [
    { 
      id: 'frontend', 
      name: 'Frontend Development', 
      icon: <Code size={24} />,
      items: ['React.js', 'Vue.js', 'Angular', 'Next.js', 'TypeScript', 'HTML5', 'CSS3', 'JavaScript']
    },
    { 
      id: 'backend', 
      name: 'Backend Development', 
      icon: <Server size={24} />,
      items: ['Python Django', 'Node.js', 'Express.js', 'FastAPI', 'GraphQL', 'REST API', 'Authentication']
    },
    { 
      id: 'database', 
      name: 'Database & Storage', 
      icon: <Database size={24} />,
      items: ['SQLite3', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Firebase', 'AWS S3']
    },
    { 
      id: 'tools', 
      name: 'Tools & DevOps', 
      icon: <Terminal size={24} />,
      items: ['Git', 'Docker', 'AWS', 'CI/CD', 'Linux', 'Nginx', 'Webpack']
    },
    { 
      id: 'ecommerce', 
      name: 'E-Commerce Skills', 
      icon: <ShoppingCart size={24} />,
      items: ['Payment Gateway', 'Inventory Management', 'Order Tracking', 'Shopping Cart', 'Product Catalog', 'Customer Management']
    }
  ];
  
  const toggleCategory = (id) => {
    setOpenCategory(openCategory === id ? null : id);
  };
  
  return (
    <section id="skills" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          &lt;Skills /&gt;
        </motion.h2>
        
        <div className="skills-accordion">
          {skills.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`accordion-item ${openCategory === category.id ? 'open' : ''}`}
            >
              <motion.button
                className="accordion-header"
                onClick={() => toggleCategory(category.id)}
                whileHover={{ backgroundColor: 'rgba(0, 255, 65, 0.1)' }}
              >
                <div className="accordion-title">
                  {category.icon}
                  <span>{category.name}</span>
                </div>
                {openCategory === category.id ? (
                  <ChevronUp size={24} className="accordion-icon" />
                ) : (
                  <ChevronDown size={24} className="accordion-icon" />
                )}
              </motion.button>
              
              <AnimatePresence>
                {openCategory === category.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="accordion-content"
                  >
                    <div className="skill-tags">
                      {category.items.map((skill, i) => (
                        <motion.span
                          key={skill}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.05 }}
                          className="skill-tag"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const [services, setServices] = useState([
    { id: 1, title: 'E-Commerce Development', description: 'Custom online stores with payment integration, inventory management, and analytics dashboard.', icon: <ShoppingCart size={40} /> },
    { id: 2, title: 'Web Applications', description: 'Full-stack web apps with React, Django, databases, and cloud deployment.', icon: <Globe size={40} /> },
    { id: 3, title: 'Backend APIs', description: 'RESTful and GraphQL APIs with authentication, rate limiting, and documentation.', icon: <Server size={40} /> },
    { id: 4, title: 'Database Design', description: 'Optimized database schemas, migrations, and performance tuning.', icon: <Database size={40} /> },
    { id: 5, title: 'Security Audit', description: 'Penetration testing, vulnerability assessment, and security hardening.', icon: <Shield size={40} /> },
    { id: 6, title: 'Performance Optimization', description: 'Speed optimization, caching strategies, and lazy loading implementations.', icon: <Zap size={40} /> },
  ]);
  
  return (
    <section id="services" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          &lt;Services /&gt;
        </motion.h2>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              viewport={{ once: true }}
              className="service-card card"
            >
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-corner tl"></div>
              <div className="service-corner br"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const [projects] = useState([
    { id: 1, title: 'ShopFlow E-Commerce', description: 'Full-featured online store with 50+ payment gateways, inventory management, and analytics.', technologies: ['React', 'Django', 'PostgreSQL', 'Stripe'] },
    { id: 2, title: 'CryptoTracker Pro', description: 'Real-time cryptocurrency tracking with portfolio management and alerts.', technologies: ['Next.js', 'FastAPI', 'MongoDB', 'WebSocket'] },
    { id: 3, title: 'TaskMaster SaaS', description: 'Project management tool with team collaboration and automation features.', technologies: ['Vue.js', 'Node.js', 'MySQL', 'Docker'] },
    { id: 4, title: 'HealthHub Portal', description: 'Healthcare appointment booking and patient management system.', technologies: ['React', 'Python', 'Redis', 'AWS'] },
  ]);
  
  return (
    <section id="projects" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          &lt;Projects /&gt;
        </motion.h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              viewport={{ once: true }}
              className="project-card card"
            >
              <div className="project-header">
                <div className="project-folder">
                  <Terminal size={24} />
                </div>
                <div className="project-links">
                  <motion.a href="#" whileHover={{ scale: 1.2 }}><Globe size={20} /></motion.a>
                  <motion.a href="#" whileHover={{ scale: 1.2 }}><Code size={20} /></motion.a>
                </div>
              </div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech) => (
                  <span key={tech} className="tech-tag">{tech}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    loadReviews();
  }, []);
  
  const loadReviews = async () => {
    try {
      const data = await api.getReviews();
      if (data.length > 0) {
        const reviewsWithClients = await Promise.all(
          data.map(async (review) => {
            const clients = await api.getClients();
            const client = clients.find(c => c.id === review.client);
            return {
              ...review,
              clientName: client?.name || 'Anonymous',
              created_at: review.created_at
            };
          })
        );
        setReviews(reviewsWithClients);
      } else {
        setReviews([
          { id: 1, clientName: 'TechCorp Inc.', rating: 5, comment: 'Outstanding work! Delivered our e-commerce platform ahead of schedule with all features working flawlessly.', created_at: '2024-01-15' },
          { id: 2, clientName: 'StartupXYZ', rating: 5, comment: 'Professional, responsive, and highly skilled. The backend API is incredibly fast and well-documented.', created_at: '2024-02-20' },
          { id: 3, clientName: 'RetailMaster', rating: 5, comment: 'Transformed our outdated website into a modern, high-converting e-commerce store. Sales increased 200%!', created_at: '2024-03-10' },
        ]);
      }
      setLoading(false);
    } catch (error) {
      setReviews([
        { id: 1, clientName: 'TechCorp Inc.', rating: 5, comment: 'Outstanding work! Delivered our e-commerce platform ahead of schedule.', created_at: '2024-01-15' },
        { id: 2, clientName: 'StartupXYZ', rating: 5, comment: 'Professional and highly skilled developer.', created_at: '2024-02-20' },
      ]);
      setLoading(false);
    }
  };
  
  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <span key={i} className={`star ${i < rating ? 'filled' : ''}`}>★</span>
    ));
  };
  
  const formatDate = (dateStr) => {
    try {
      return new Date(dateStr).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };
  
  return (
    <section id="reviews" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          &lt;Reviews /&gt;
        </motion.h2>
        
        {loading ? (
          <div className="loading">Loading reviews...</div>
        ) : (
          <div className="reviews-grid">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.15 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true }}
                className="review-card card"
              >
                <div className="review-header">
                  <div className="review-client">
                    <div className="client-avatar">
                      {review.clientName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="client-name">{review.clientName}</h4>
                      <span className="review-date">{formatDate(review.created_at)}</span>
                    </div>
                  </div>
                  <div className="review-rating">
                    {renderStars(review.rating)}
                  </div>
                </div>
                <p className="review-comment">"{review.comment}"</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('');
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    try {
      await api.createContact(formData);
      setStatus('success');
      setFormData({ name: '', email: '', mobile: '', subject: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus(''), 3000);
    }
  };
  
  return (
    <section id="contact" className="section">
      <div className="container">
        <motion.h2 
          className="section-title"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          &lt;Contact /&gt;
        </motion.h2>
        
        <div className="contact-grid">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="contact-info"
          >
            <div className="terminal contact-terminal">
              <div className="terminal-header">
                <div className="terminal-dot red"></div>
                <div className="terminal-dot yellow"></div>
                <div className="terminal-dot green"></div>
              </div>
              <div className="terminal-content">
                <p className="terminal-line">
                  <span className="comment"># Get in Touch</span>
                </p>
                <p className="terminal-line">
                  <span className="keyword">console</span>.<span className="method">log</span>(<span className="string">'Let\'s build something amazing!'</span>);
                </p>
                <p className="terminal-line">
                  <span className="keyword">const</span> contact = {'{'}
                </p>
                <p className="terminal-line indent">
                  email: <span className="string">'{MY_INFO.email}'</span>,
                </p>
                <p className="terminal-line indent">
                  mobile: <span className="string">'{MY_INFO.mobile}'</span>,
                </p>
                <p className="terminal-line indent">
                  location: <span className="string">'{MY_INFO.location}'</span>,
                </p>
                <p className="terminal-line indent">
                  availability: <span className="string">'Open for projects'</span>
                </p>
                <p className="terminal-line">{'}'}</p>
                <p className="terminal-line" style={{ marginTop: '1rem' }}>
                  <span className="comment">// Social Links</span>
                </p>
                <p className="terminal-line">
                  <span className="keyword">await</span> connect(<span className="string">'github'</span>);
                </p>
                <p className="terminal-line">
                  <span className="keyword">await</span> connect(<span className="string">'linkedin'</span>);
                </p>
              </div>
            </div>
            
            <div className="social-links">
              <motion.a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="social-btn" whileHover={{ scale: 1.1 }}>
                <Code size={24} /> GitHub
              </motion.a>
              <motion.a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="social-btn" whileHover={{ scale: 1.1 }}>
                <Globe size={24} /> LinkedIn
              </motion.a>
            </div>
          </motion.div>
          
          <motion.form
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="contact-form"
          >
            <div className="form-group">
              <label className="label">Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input"
                placeholder="Enter your name"
                required
              />
            </div>
            
            <div className="form-row">
              <div className="form-group">
                <label className="label">Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="input"
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div className="form-group">
                <label className="label">Mobile</label>
                <input
                  type="tel"
                  name="mobile"
                  value={formData.mobile}
                  onChange={handleChange}
                  className="input"
                  placeholder="+91 98765 43210"
                />
              </div>
            </div>
            
            <div className="form-group">
              <label className="label">Subject *</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className="input"
                placeholder="Project inquiry..."
                required
              />
            </div>
            
            <div className="form-group">
              <label className="label">Message *</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                className="input"
                placeholder="Tell me about your project..."
                required
              ></textarea>
            </div>
            
            <motion.button
              type="submit"
              className={`btn submit-btn ${status}`}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              disabled={status === 'sending'}
            >
              {status === 'sending' ? 'Sending...' : status === 'success' ? 'Sent!' : status === 'error' ? 'Error!' : 'Send_Message'}
            </motion.button>
          </motion.form>
        </div>
        
        <ClientForm />
      </div>
    </section>
  );
};

const ClientForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    website_name: '',
    rating: 5,
    comment: ''
  });
  const [showReview, setShowReview] = useState(false);
  const [status, setStatus] = useState('');
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    
    try {
      const client = await api.createClient({
        name: formData.name,
        mobile: formData.mobile,
        email: formData.email,
        website_name: formData.website_name
      });
      
      if (showReview && formData.comment) {
        await api.createReview({
          client: client.id,
          rating: parseInt(formData.rating),
          comment: formData.comment
        });
      }
      
      setStatus('success');
      setFormData({ name: '', mobile: '', email: '', website_name: '', rating: 5, comment: '' });
      setShowReview(false);
      setTimeout(() => setStatus(''), 3000);
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus(''), 3000);
    }
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="client-form-section"
    >
      <h3 className="client-form-title">
        <ShoppingCart size={24} /> Client Project Form
      </h3>
      <form onSubmit={handleSubmit} className="client-form">
        <div className="form-row">
          <div className="form-group">
            <label className="label">Client Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="input"
              placeholder="Client name"
              required
            />
          </div>
          <div className="form-group">
            <label className="label">Mobile Number *</label>
            <input
              type="tel"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
              className="input"
              placeholder="+91 XXXXX XXXXX"
              required
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label className="label">Email ID *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="input"
              placeholder="client@email.com"
              required
            />
          </div>
          <div className="form-group">
            <label className="label">Website Name *</label>
            <input
              type="text"
              name="website_name"
              value={formData.website_name}
              onChange={handleChange}
              className="input"
              placeholder="my-awesome-website.com"
              required
            />
          </div>
        </div>
        
        <div className="review-toggle">
          <label className="toggle-label">
            <input
              type="checkbox"
              checked={showReview}
              onChange={(e) => setShowReview(e.target.checked)}
            />
            <span className="toggle-text">Add Review</span>
          </label>
        </div>
        
        {showReview && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="review-form"
          >
            <div className="form-group">
              <label className="label">Rating</label>
              <div className="rating-input">
                {[1, 2, 3, 4, 5].map((star) => (
                  <motion.span
                    key={star}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className={`star-input ${star <= formData.rating ? 'active' : ''}`}
                    onClick={() => setFormData({ ...formData, rating: star })}
                  >
                    ★
                  </motion.span>
                ))}
              </div>
            </div>
            
            <div className="form-group">
              <label className="label">Your Review</label>
              <textarea
                name="comment"
                value={formData.comment}
                onChange={handleChange}
                className="input"
                placeholder="Share your experience..."
              ></textarea>
            </div>
          </motion.div>
        )}
        
        <motion.button
          type="submit"
          className={`btn submit-btn ${status}`}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          disabled={status === 'sending'}
        >
          {status === 'sending' ? 'Submitting...' : status === 'success' ? 'Submitted!' : status === 'error' ? 'Error!' : 'Submit_Project'}
        </motion.button>
      </form>
    </motion.div>
  );
};

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="logo-bracket">[</span>
            <span className="logo-text">RAJA</span>
            <span className="logo-bracket">]</span>
          </div>
          
          <p className="footer-text">
            &lt;/&gt; with passion | Built with React & Django
          </p>
          
          <div className="footer-links">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Rajadurai. All rights reserved.</p>
          <p className="footer-hacker">
            <span className="hacker-text">System Status: </span>
            <span className="status-online">● Online</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export { Navbar, Hero, About, Skills, Services, Projects, Reviews, Contact, Footer, MatrixRain };
