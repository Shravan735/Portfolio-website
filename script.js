const portfolioData = {
    projects: [
        {
            title: 'NextRole — Career Intelligence Platform',
            description: 'Built a platform that bridges student skills with current IT industry roles, with career mapping and competitive presentation in a college contest.',
            technologies: ['Python', 'SQL', 'Power BI', 'Automation']
        },
        {
            title: 'Retail Sales Forecasting & Optimization',
            description: 'Developed a retail forecasting solution with Random Forest, XGBoost, and LSTM models plus inventory optimization dashboards.',
            technologies: ['Python', 'XGBoost', 'LSTM', 'Data Visualization']
        },
        {
            title: 'LiveOps Automation Toolkit',
            description: 'Created automation scripts to streamline Live Server Update preparation, patch workflows, and Google Drive file organization.',
            technologies: ['Python', 'CSV', 'Google Drive API', 'Automation']
        }
    ],
    skills: [
        { name: 'Python', level: 92 },
        { name: 'SQL', level: 88 },
        { name: 'Power BI', level: 83 },
        { name: 'Automation', level: 90 },
        { name: 'Git & GitHub', level: 87 },
        { name: 'Data Analysis', level: 86 },
        { name: 'Machine Learning', level: 78 },
        { name: 'Problem Solving', level: 89 }
    ],
    timeline: [
        {
            title: 'Garden City Games — Intern',
            organization: 'Garden City Games',
            date: 'March 2026 – Present',
            description: 'Develop Python automation scripts for LiveOps workflows, patch update preparation, and Google Drive file management to reduce manual effort.'
        },
        {
            title: 'B.E. Computer Science & Engineering',
            organization: 'Sri Siddhartha Institute of Technology, Tumakuru',
            date: '2022 – 2026',
            description: 'Undergraduate studies focused on software engineering, data systems, and practical solutions for real-world challenges.'
        },
        {
            title: 'Pre-University (PCMC)',
            organization: 'Mahesh PU College, Chitradurga',
            date: '2022',
            description: 'Completed Physics, Chemistry, Mathematics, and Computer Science with a strong analytical foundation.'
        },
        {
            title: 'Certifications & Achievements',
            organization: 'Various Programs',
            date: '2022 – 2025',
            description: 'IBM Data Analysis Fundamentals, ML for Python Developers, NPTEL Cloud Computing, NPTEL Soft Skills, Infosys Database Fundamentals, plus strong case competition performance.'
        }
    ]
};

const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');

window.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    loadSkills();
    loadTimeline();
    setupNavigation();
});

function setupNavigation() {
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetSection = button.dataset.section;
            switchSection(targetSection);
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
        });
    });
}

function switchSection(targetSectionId) {
    sections.forEach(section => {
        section.classList.toggle('hidden', section.id !== targetSectionId);
    });

    if (targetSectionId === 'skills') {
        animateSkillBars();
    }
}

function scrollToSection(sectionId) {
    const targetButton = document.querySelector(`[data-section="${sectionId}"]`);
    if (targetButton) {
        targetButton.click();
    }
}

function loadProjects() {
    const projectGrid = document.getElementById('projectGrid');
    portfolioData.projects.forEach(project => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        const techTags = project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('');
        projectCard.innerHTML = `
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tech">${techTags}</div>
        `;
        projectGrid.appendChild(projectCard);
    });
}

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

function animateSkillBars() {
    document.querySelectorAll('.skill-progress').forEach((bar, index) => {
        setTimeout(() => {
            bar.style.width = `${bar.dataset.level}%`;
        }, index * 90);
    });
}

function loadTimeline() {
    const timeline = document.getElementById('timeline');
    portfolioData.timeline.forEach(item => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.innerHTML = `
            <h3>${item.title}</h3>
            <div class="timeline-date">${item.date}</div>
            <h4>${item.organization}</h4>
            <p>${item.description}</p>
        `;
        timeline.appendChild(timelineItem);
    });
}

window.scrollToSection = scrollToSection;
