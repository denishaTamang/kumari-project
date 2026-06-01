// Internship Data
const internships = [
    { id: 1, title: "Frontend Developer Intern", company: "Tech Solutions Nepal", email: "hr@techsolutions.com.np", location: "Kathmandu", salary: "Nrs. 15,000/month", exp: "Fresher", skills: ["HTML", "CSS", "JavaScript", "React"], training: "MERN Stack", price: "Rs.15,000" },
    { id: 2, title: "UI/UX Design Intern", company: "Creative Studio", email: "careers@creativestudio.com", location: "Lalitpur", salary: "Nrs. 18,000/month", exp: "Fresher", skills: ["Figma", "Adobe XD", "User Research"], training: "UI/UX Design", price: "Rs.12,000" },
    { id: 3, title: "React Developer Intern", company: "AppWorks Nepal", email: "jobs@appworks.com.np", location: "Kathmandu", salary: "Nrs. 16,000/month", exp: "Fresher", skills: ["React", "JavaScript", "Tailwind"], training: "MERN Stack", price: "Rs.15,000" },
    { id: 4, title: "Python Developer Intern", company: "DataHub", email: "hr@datahub.com", location: "Kathmandu", salary: "Nrs. 17,000/month", exp: "Fresher", skills: ["Python", "Node.js", "SQL"], training: "Python Training", price: "Rs.14,000" },
    { id: 5, title: "Full Stack Developer Intern", company: "WebCraft", email: "careers@webcraft.com", location: "Lalitpur", salary: "Nrs. 20,000/month", exp: "Fresher", skills: ["React", "Node.js", "MongoDB"], training: "MERN Stack", price: "Rs.15,000" },
    { id: 6, title: "QA Intern", company: "TestWorks", email: "hr@testworks.com", location: "Bhaktapur", salary: "Nrs. 12,000/month", exp: "Fresher", skills: ["Manual Testing", "Bug Tracking"], training: "Testing", price: "Rs.8,000" },
    { id: 7, title: "WordPress Intern", company: "WP Nepal", email: "jobs@wpnepal.com", location: "Kathmandu", salary: "Nrs. 13,000/month", exp: "Fresher", skills: ["WordPress", "PHP"], training: "WordPress", price: "Rs.10,000" }
];

// Global variables
let userSkills = [];
let savedJobs = JSON.parse(localStorage.getItem('savedJobs')) || [];
let currentPage = 1;
let itemsPerPage = 6;
let currentFilteredJobs = [...internships];

// Load saved skills
const savedUserSkills = localStorage.getItem('userSkills');
if (savedUserSkills) {
    userSkills = JSON.parse(savedUserSkills);
}

// ========== SKILLS ==========
function updateSkillsDisplay() {
    const span = document.getElementById('selectedSpan');
    if (userSkills.length === 0) {
        span.textContent = 'None';
    } else {
        span.textContent = userSkills.join(', ');
    }
    localStorage.setItem('userSkills', JSON.stringify(userSkills));
    renderJobs();
}

function setupSkills() {
    const allSkills = document.querySelectorAll('.skill');
    allSkills.forEach(skill => {
        const skillName = skill.getAttribute('data-skill');
        if (userSkills.includes(skillName)) {
            skill.classList.add('active');
        }
        skill.addEventListener('click', function() {
            const name = this.getAttribute('data-skill');
            if (this.classList.contains('active')) {
                this.classList.remove('active');
                userSkills = userSkills.filter(s => s !== name);
            } else {
                this.classList.add('active');
                if (!userSkills.includes(name)) {
                    userSkills.push(name);
                }
            }
            updateSkillsDisplay();
        });
    });
}

document.getElementById('clearSkillsBtn').addEventListener('click', () => {
    const allSkills = document.querySelectorAll('.skill');
    allSkills.forEach(s => s.classList.remove('active'));
    userSkills = [];
    updateSkillsDisplay();
    showToast('All skills cleared!');
});

function toggleGroup(element) {
    const skillList = element.nextElementSibling;
    skillList.classList.toggle('collapsed');
}

// ========== JOBS ==========
function renderJobs() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const selectedLocation = document.getElementById('locationSelect').value;
    const selectedExp = document.getElementById('expSelect').value;
    
    let filtered = internships.filter(job => {
        const matchSearch = job.title.toLowerCase().includes(searchTerm);
        const matchLocation = selectedLocation === 'all' || job.location === selectedLocation;
        const matchExp = selectedExp === 'all' || job.exp === selectedExp;
        return matchSearch && matchLocation && matchExp;
    });
    
    currentFilteredJobs = filtered;
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedJobs = filtered.slice(startIndex, startIndex + itemsPerPage);
    const totalPages = Math.ceil(filtered.length / itemsPerPage);
    const container = document.getElementById('jobsGrid');
    container.innerHTML = '';
    
    if (paginatedJobs.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:40px;">No internships found.</p>';
    } else {
        paginatedJobs.forEach(job => {
            const isJobSaved = savedJobs.includes(job.id);
            const missingSkills = job.skills.filter(s => !userSkills.includes(s));
            const card = document.createElement('div');
            card.className = 'job-card';
            card.innerHTML = `
                <div class="save-icon ${isJobSaved ? 'saved' : ''}" onclick="toggleSaveJob(${job.id}, this)">${isJobSaved ? '⭐' : '☆'}</div>
                <h3>${job.title}</h3>
                <div class="job-company">${job.company}</div>
                <div class="job-details">
                    <span class="job-detail">📍 ${job.location}</span>
                    <span class="job-detail">💰 ${job.salary}</span>
                    <span class="job-detail">⏱️ ${job.exp}</span>
                </div>
                <div class="job-skills">📚 Required: ${job.skills.join(', ')}</div>
                ${missingSkills.length ? `<div class="missing-badge">⚠️ Missing: ${missingSkills.join(', ')}</div>` : ''}
                <div class="job-buttons">
                    <button class="btn-fit" onclick="checkSkillGap(${job.id})">🔍 Check Your Fit</button>
                    <button class="btn-apply" onclick="submitApplication('${job.title}')">📝 Apply</button>
                </div>
                <div class="job-footer">
                    <button onclick="openLocationMap('${job.location}')">🗺️ View Map</button>
                    <button onclick="openMessageModal(${job.id})">💬 Message</button>
                </div>
            `;
            container.appendChild(card);
        });
    }
    
    document.getElementById('pageInfo').textContent = `Page ${currentPage} of ${totalPages || 1}`;
    document.getElementById('prevBtn').disabled = currentPage === 1;
    document.getElementById('nextBtn').disabled = currentPage === totalPages || totalPages === 0;
}

function toggleSaveJob(jobId, element) {
    if (savedJobs.includes(jobId)) {
        savedJobs = savedJobs.filter(id => id !== jobId);
        element.classList.remove('saved');
        element.textContent = '☆';
        showToast('Job removed!');
    } else {
        savedJobs.push(jobId);
        element.classList.add('saved');
        element.textContent = '⭐';
        showToast('Job saved! ⭐');
    }
    localStorage.setItem('savedJobs', JSON.stringify(savedJobs));
    document.getElementById('savedCount').textContent = savedJobs.length;
}

function checkSkillGap(jobId) {
    const job = internships.find(j => j.id === jobId);
    const missing = job.skills.filter(s => !userSkills.includes(s));
    if (missing.length === 0) {
        alert(`✓ Congratulations! You're qualified for ${job.title}!`);
    } else {
        alert(`⚠️ Skill Gap for ${job.title}\n\nMissing: ${missing.join(', ')}\n\n🎓 Recommended: ${job.training}\n💰 Fee: ${job.price}`);
    }
}

function submitApplication(jobTitle) {
    const subject = encodeURIComponent(`Application: ${jobTitle}`);
    const body = encodeURIComponent(`Hello,\n\nI am applying for ${jobTitle}.\n\nMy Skills: ${userSkills.join(', ') || 'Not specified'}\n\nResume attached.\n\nThank you.`);
    window.location.href = `mailto:info@kumarijob.com?subject=${subject}&body=${body}`;
    showToast(`Applied for ${jobTitle}!`);
}

function openLocationMap(location) {
    let mapUrl = '';
    if (location === 'Kathmandu') mapUrl = 'https://maps.google.com/?q=Kathmandu+Nepal';
    else if (location === 'Lalitpur') mapUrl = 'https://maps.google.com/?q=Lalitpur+Nepal';
    else mapUrl = 'https://maps.google.com/?q=Bhaktapur+Nepal';
    window.open(mapUrl, '_blank');
}

function openMessageModal(jobId) {
    const job = internships.find(j => j.id === jobId);
    window.currentJob = job;
    document.getElementById('msgCompany').innerHTML = `<strong>${job.company}</strong><br>📧 ${job.email}<br>📍 ${job.location}`;
    document.getElementById('msgModal').style.display = 'block';
}

function closeMsg() {
    document.getElementById('msgModal').style.display = 'none';
}

document.getElementById('sendMsgBtn').addEventListener('click', () => {
    const message = document.getElementById('msgText').value.trim();
    if (!message || !window.currentJob) return;
    const subject = encodeURIComponent(`Inquiry: ${window.currentJob.title}`);
    const body = encodeURIComponent(`Hello,\n\nI'm interested in ${window.currentJob.title}.\n\nMessage: ${message}\n\nMy Skills: ${userSkills.join(', ')}`);
    window.location.href = `mailto:${window.currentJob.email}?subject=${subject}&body=${body}`;
    showToast('Message sent!');
    closeMsg();
});

// ========== SAVED JOBS MODAL ==========
function closeSaved() {
    document.getElementById('savedModal').style.display = 'none';
}

document.getElementById('savedJobsBtn').addEventListener('click', () => {
    const saved = internships.filter(j => savedJobs.includes(j.id));
    const listContainer = document.getElementById('savedList');
    if (saved.length === 0) {
        listContainer.innerHTML = '<p style="text-align:center; padding:20px;">No saved jobs. Click ⭐ to save.</p>';
    } else {
        listContainer.innerHTML = saved.map(job => `
            <div style="border:1px solid #e2e8f0; border-radius:12px; padding:15px; margin-bottom:12px;">
                <h4>${job.title}</h4>
                <p style="color:#10b981;">${job.company}</p>
                <button onclick="submitApplication('${job.title}')" style="background:#10b981; color:white; border:none; padding:8px 18px; border-radius:20px; margin-top:8px; cursor:pointer;">Apply</button>
            </div>
        `).join('');
    }
    document.getElementById('savedModal').style.display = 'block';
});

// ========== RESUME UPLOAD ==========
document.getElementById('uploadBtn').addEventListener('click', () => document.getElementById('resumeFile').click());
document.getElementById('resumeFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        if (file.size > 5 * 1024 * 1024) {
            alert('File too large! Max 5MB.');
            return;
        }
        document.getElementById('fileName').textContent = file.name;
        showToast('CV uploaded! ✅');
        localStorage.setItem('resumeName', file.name);
    }
});

// ========== PAGINATION ==========
function goPrevPage() {
    if (currentPage > 1) {
        currentPage--;
        renderJobs();
    }
}
function goNextPage() {
    if (currentPage < Math.ceil(currentFilteredJobs.length / itemsPerPage)) {
        currentPage++;
        renderJobs();
    }
}

document.getElementById('prevBtn').addEventListener('click', goPrevPage);
document.getElementById('nextBtn').addEventListener('click', goNextPage);

// ========== FILTERS ==========
document.getElementById('searchInput').addEventListener('input', () => {
    currentPage = 1;
    renderJobs();
});
document.getElementById('locationSelect').addEventListener('change', () => {
    currentPage = 1;
    renderJobs();
});
document.getElementById('expSelect').addEventListener('change', () => {
    currentPage = 1;
    renderJobs();
});

// ========== DARK MODE ==========
document.getElementById('darkBtn').addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    document.getElementById('darkBtn').textContent = isDark ? '☀️ Light' : '🌙 Dark';
    localStorage.setItem('darkMode', isDark);
});
if (localStorage.getItem('darkMode') === 'true') {
    document.body.classList.add('dark');
    document.getElementById('darkBtn').textContent = '☀️ Light';
}

// ========== NAVIGATION ==========
document.getElementById('homeLink').addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.getElementById('jobsLink').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('jobsGrid').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('exploreBtn').addEventListener('click', () => {
    document.getElementById('jobsGrid').scrollIntoView({ behavior: 'smooth' });
});
document.getElementById('footerHome').addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
document.getElementById('footerJobs').addEventListener('click', (e) => {
    e.preventDefault();
    document.getElementById('jobsGrid').scrollIntoView({ behavior: 'smooth' });
});

// ========== TRAININGS ==========
document.getElementById('trainingsLink').addEventListener('click', (e) => {
    e.preventDefault();
    alert("📚 KUMARI JOB TRAININGS\n\n• MERN Stack - 3 months | Rs.15,000\n• UI/UX Design - 2 months | Rs.12,000\n• Digital Marketing - 2 months | Rs.10,000\n• HR Management - 1.5 months | Rs.8,000\n• Accounting - 2 months | Rs.9,000\n• Software Testing - 1.5 months | Rs.8,000\n\n📞 Contact: 01-5199600\n📧 info@kumarijob.com");
});
document.getElementById('footerTrainings').addEventListener('click', (e) => {
    e.preventDefault();
    alert("📚 KUMARI JOB TRAININGS\n\n• MERN Stack - 3 months | Rs.15,000\n• UI/UX Design - 2 months | Rs.12,000\n• Digital Marketing - 2 months | Rs.10,000\n• HR Management - 1.5 months | Rs.8,000\n• Accounting - 2 months | Rs.9,000\n• Software Testing - 1.5 months | Rs.8,000\n\n📞 Contact: 01-5199600\n📧 info@kumarijob.com");
});

// ========== CONTACT ==========
document.getElementById('contactLink').addEventListener('click', (e) => {
    e.preventDefault();
    alert("📞 CONTACT KUMARI JOB\n\n📍 Kathmandu, Nepal\n📞 01-5199600\n📧 info@kumarijob.com\n🌐 www.kumarijob.com\n⏰ Sun-Fri, 9AM-6PM");
});
document.getElementById('footerContact').addEventListener('click', (e) => {
    e.preventDefault();
    alert("📞 CONTACT KUMARI JOB\n\n📍 Kathmandu, Nepal\n📞 01-5199600\n📧 info@kumarijob.com\n🌐 www.kumarijob.com\n⏰ Sun-Fri, 9AM-6PM");
});

// ========== BACK TO TOP ==========
window.addEventListener('scroll', () => {
    const btn = document.getElementById('backTop');
    if (window.scrollY > 300) {
        btn.classList.add('show');
    } else {
        btn.classList.remove('show');
    }
});
document.getElementById('backTop').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========== TOAST FUNCTION ==========
function showToast(message) {
    const existingToast = document.querySelector('.toast');
    if (existingToast) existingToast.remove();
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
}

// ========== INITIALIZE ==========
setupSkills();
updateSkillsDisplay();
renderJobs();
document.getElementById('savedCount').textContent = savedJobs.length;