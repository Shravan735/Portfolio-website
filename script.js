// Portfolio data
const portfolioData = {
    projects: [
        {
            title: "E-Commerce Platform",
            description: "A full-stack e-commerce web application with user authentication, product management, shopping cart, and payment integration.",
            technologies: ["React", "Node.js", "MongoDB", "Stripe"],
            gradient: "linear-gradient(135deg, rgba(45, 53, 97, 0.8), rgba(26, 26, 46, 0.8))"
        },
        {
            title: "Weather App",
            description: "A responsive weather application that provides real-time weather data with location-based forecasts and interactive maps.",
            technologies: ["JavaScript", "API Integration", "CSS3", "HTML5"],
            gradient: "linear-gradient(135deg, rgba(35, 35, 65, 0.8), rgba(20, 20, 40, 0.8))"
        },
        {
            title: "Task Management System",
            description: "A collaborative task management tool with real-time updates, team collaboration features, and progress tracking.",
            technologies: ["Vue.js", "Socket.io", "Express.js", "PostgreSQL"],
            gradient: "linear-gradient(135deg, rgba(30, 30, 60, 0.8), rgba(40, 40, 80, 0.8))"
        },
        {
            title: "Mobile Fitness App",
            description: "A cross-platform mobile application for fitness tracking with workout plans, progress monitoring, and social features.",
            technologies: ["React Native", "Firebase", "Redux", "Chart.js"],
            gradient: "linear-gradient(135deg, rgba(25, 25, 50, 0.8), rgba(35, 35, 70, 0.8))"
        },
        {
            title: "Data Visualization Dashboard",
            description: "An interactive dashboard for data analysis and visualization with real-time charts, filters, and export functionality.",
            technologies: ["D3.js", "Python", "Flask", "Chart.js"],
            gradient: "linear-gradient(135deg, rgba(40, 40, 75, 0.8), rgba(30, 30, 55, 0.8))"
        },
        {
            title: "Blog Platform",
            description: "A modern blogging platform with markdown support, comment system, user profiles, and content management features.",
            technologies: ["Next.js", "TypeScript", "Prisma", "Tailwind CSS"],
            gradient: "linear-gradient(135deg, rgba(35, 35, 65, 0.8), rgba(45, 45, 85, 0.8))"
        }
    ],
    skills: [
        { name: "JavaScript", level: 90 },
        { name: "Python", level: 85 },
        { name: "React.js", level: 88 },
        { name: "Node.js", level: 82 },
        { name: "HTML/CSS", level: 95 },
        { name: "SQL Databases", level: 78 },
        { name: "Git & Version Control", level: 87 },
        { name: "Data Structures & Algorithms", level: 80 },
        { name: "Machine Learning", level: 70 },
        { name: "Mobile Development", level: 75 },
        { name: "Cloud Computing", level: 72 },
        { name: "UI/UX Design", level: 68 }
    ],
    timeline: [
        {
            title: "Computer Science Student",
            organization: "University Name",
            date: "2022 - Present",
            description: "Currently pursuing a Bachelor's degree in Computer Science with a focus on software engineering and data science. Maintaining a strong GPA while actively participating in coding competitions and tech communities."
        },
        {
            title: "Frontend Developer Intern",
            organization: "Tech Startup Inc.",
            date: "Summer 2023",
            description: "Developed responsive web applications using React.js and modern CSS frameworks. Collaborated with the design team to implement user-friendly interfaces and improved website performance by 30%."
        },
        {
            title: "Programming Tutor",
            organization: "University Tutoring Center",
            date: "2023 - Present",
            description: "Provide tutoring services for introductory programming courses including Python, Java, and data structures. Help students understand complex programming concepts and improve their problem-solving skills."
        },
        {
            title: "Hackathon Winner",
            organization: "CodeFest 2023",
            date: "March 2023",
            description: "Won first place in a 48-hour hackathon by developing an innovative mobile app for sustainable living. Led a team of 4 developers and successfully pitched the solution to industry judges."
        },
        {
            title: "Open Source Contributor",
            organization: "Various Projects",
            date: "2022 - Present",
            description: "Actively contribute to open-source projects on GitHub, focusing on web development frameworks and developer tools. Have made contributions to projects with over 10k stars."
        }
    ]
};

// DOM Elements
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');
const particlesContainer = document.querySelector('.particles');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    createParticles();
    loadProjects();
    loadSkills();
    loadTimeline();
    setupNavigation();
    setupContactForm();
});

// Create floating particles
function createParticles() {
    const particleCount = 80;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random animation delay and duration
        particle.style.animationDelay = Math.random() * 8 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        
        // Random size for star-like effect
        const size = Math.random() * 3 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random opacity for twinkling effect
        particle.style.opacity = Math.random() * 0.8 + 0.2;
        
        particlesContainer.appendChild(particle);
    }
}

// Navigation functionality
function setupNavigation() {
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetSection = button.dataset.section;
            switchSection(targetSection);
            
            // Update active nav button
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
}

// Switch between sections
function switchSection(targetSectionId) {
    sections.forEach(section => {
        section.classList.remove('active');
        section.classList.add('hidden');
    });
    
    const targetSection = document.getElementById(targetSectionId);
    if (targetSection) {
        setTimeout(() => {
            targetSection.classList.remove('hidden');
            setTimeout(() => {
                targetSection.classList.add('active');
                
                // Trigger skill animations if skills section
                if (targetSectionId === 'skills') {
                    animateSkillBars();
                }
            }, 50);
        }, 300);
    }
}

// Scroll to section (for buttons)
function scrollToSection(sectionId) {
    const targetButton = document.querySelector(`[data-section="${sectionId}"]`);
    if (targetButton) {
        targetButton.click();
    }
}

// Load projects dynamically
function loadProjects() {
    const projectGrid = document.getElementById('projectGrid');
    
    portfolioData.projects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        projectCard.style.background = project.gradient;
        projectCard.style.animationDelay = (index * 0.2) + 's';
        
        const techTags = project.technologies.map(tech => 
            `<span class="tech-tag">${tech}</span>`
        ).join('');
        
        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tech">${techTags}</div>
        `;
        
        projectGrid.appendChild(projectCard);
    });
}

// Load skills dynamically
function loadSkills() {
    const skillsGrid = document.getElementById('skillsGrid');
    
    portfolioData.skills.forEach(skill => {
        const skillItem = document.createElement('div');
        skillItem.className = 'skill-item';
        
        skillItem.innerHTML = `
            <div class="skill-name">${skill.name}</div>
            <div class="skill-bar">
                <div class="skill-progress" data-level="${skill.level}"></div>
            </div>
        `;
        
        skillsGrid.appendChild(skillItem);
    });
}

// Animate skill progress bars
function animateSkillBars() {
    const skillProgressBars = document.querySelectorAll('.skill-progress');
    
    skillProgressBars.forEach((bar, index) => {
        const level = bar.dataset.level;
        setTimeout(() => {
            bar.style.width = level + '%';
        }, index * 100);
    });
}

// Load timeline dynamically
function loadTimeline() {
    const timeline = document.getElementById('timeline');
    
    portfolioData.timeline.forEach(item => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        
        timelineItem.innerHTML = `
            <h3>${item.title}</h3>
            <div class="timeline-date">${item.date}</div>
            <h4 style="color: rgba(255,255,255,0.9); margin-bottom: 10px;">${item.organization}</h4>
            <p>${item.description}</p>
        `;
        
        timeline.appendChild(timelineItem);
    });
}

// Contact form functionality
function setupContactForm() {
    const form = document.getElementById('contactForm');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        // Validate form
        if (validateForm(formData)) {
            // Simulate form submission
            showFormSuccess();
            form.reset();
        }
    });
}

// Form validation
function validateForm(data) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!data.name.trim()) {
        showFormError('Please enter your name');
        return false;
    }
    
    if (!emailRegex.test(data.email)) {
        showFormError('Please enter a valid email address');
        return false;
    }
    
    if (!data.subject.trim()) {
        showFormError('Please enter a subject');
        return false;
    }
    
    if (!data.message.trim()) {
        showFormError('Please enter your message');
        return false;
    }
    
    return true;
}

// Show form success message
function showFormSuccess() {
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Message Sent Successfully!';
    submitBtn.style.background = 'linear-gradient(45deg, #28a745, #20c997)';
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = 'linear-gradient(45deg, #667eea, #764ba2)';
    }, 3000);
}

// Show form error message
function showFormError(message) {
    const submitBtn = document.querySelector('.submit-btn');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = message;
    submitBtn.style.background = 'linear-gradient(45deg, #dc3545, #c82333)';
    
    setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.background = 'linear-gradient(45deg, #667eea, #764ba2)';
    }, 3000);
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards for scroll animations
document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => observer.observe(card));
});

// Add smooth scrolling behavior
window.addEventListener('load', () => {
    // Ensure smooth transitions
    document.body.style.opacity = '1';
    
    // Add keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key >= '1' && e.key <= '6') {
            const sectionIndex = parseInt(e.key) - 1;
            const sections = ['home', 'about', 'projects', 'skills', 'experience', 'contact'];
            if (sections[sectionIndex]) {
                switchSection(sections[sectionIndex]);
                navButtons.forEach(btn => btn.classList.remove('active'));
                document.querySelector(`[data-section="${sections[sectionIndex]}"]`).classList.add('active');
            }
        }
    });
});

// Performance optimization - lazy load animations
function initLazyAnimations() {
    const animatedElements = document.querySelectorAll('.project-card, .skill-item, .timeline-item');
    
    const animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
            }
        });
    }, { threshold: 0.2 });
    
    animatedElements.forEach(el => {
        el.style.animationPlayState = 'paused';
        animationObserver.observe(el);
    });
}

// Initialize lazy animations when DOM is ready
document.addEventListener('DOMContentLoaded', initLazyAnimations);

// Make scrollToSection function globally accessible
window.scrollToSection = scrollToSection;
