/**
 * Premium Developer Portfolio
 * Dynamic Rendering, Theme Management, and Interactions
 * By Siddhesh Patil
 */

// ============================================
// THEME MANAGER
// ============================================

const ThemeManager = {
  getTheme() {
    return localStorage.getItem('theme') || 'dark';
  },

  setTheme(theme) {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    this.updateToggleIcon(theme);
  },

  toggle() {
    const currentTheme = this.getTheme();
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    this.setTheme(newTheme);
  },

  updateToggleIcon(theme) {
    const icon = document.querySelector('.theme-toggle i');
    if (icon) {
      icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
  },

  init() {
    const savedTheme = this.getTheme();
    this.setTheme(savedTheme);
  }
};

// ============================================
// TOAST NOTIFICATIONS
// ============================================

const Toast = {
  element: null,
  messageEl: null,
  timeout: null,

  init() {
    this.element = document.getElementById('toast');
    this.messageEl = document.getElementById('toast-message');
  },

  show(message, duration = 2500) {
    if (!this.element || !this.messageEl) return;
    
    if (this.timeout) {
      clearTimeout(this.timeout);
    }

    this.messageEl.textContent = message;
    this.element.classList.add('show');

    this.timeout = setTimeout(() => {
      this.element.classList.remove('show');
    }, duration);
  }
};

// ============================================
// CLIPBOARD MANAGER
// ============================================

const ClipboardManager = {
  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      const textArea = document.createElement('textarea');
      textArea.value = text;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      document.body.appendChild(textArea);
      textArea.select();
      
      try {
        document.execCommand('copy');
        document.body.removeChild(textArea);
        return true;
      } catch (fallbackErr) {
        document.body.removeChild(textArea);
        return false;
      }
    }
  }
};

// ============================================
// PROFILE RENDERER
// ============================================

const ProfileRenderer = {
  // Render hero info
  renderHero(profile) {
    const container = document.getElementById('hero-info');
    if (!container || !profile) return;

    container.innerHTML = `
      <h1>${profile.name}</h1>
      <p class="subtitle">${profile.tagline}</p>
      <p class="bio-text">${profile.bio}</p>
      <div class="meta-info">
        <div class="meta-item">
          <i class="fas fa-map-marker-alt"></i>
          ${profile.location}
        </div>
        <div class="meta-item">
          <i class="fas fa-circle" style="font-size: 0.5rem;"></i>
        </div>
        <div class="meta-item">
          <i class="fas fa-briefcase"></i>
          ${profile.availability}
        </div>
      </div>
    `;
  },

  // Render status badge
  renderStatus(profile) {
    const container = document.getElementById('status-badge');
    if (!container || !profile) return;

    const isActive = profile.status === 'active';
    container.innerHTML = `
      <span class="indicator"></span>
      <span>${isActive ? 'Available for Projects' : 'Currently Unavailable'}</span>
    `;
  },

  // Render about section
  renderAbout(about) {
    const container = document.getElementById('about-section');
    if (!container || !about) return;

    container.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">
          <i class="fas fa-user"></i>
          ${about.title}
        </h2>
      </div>
      <div class="about-card">
        <p>${about.description}</p>
      </div>
    `;
  },

  // Render skills
  renderSkills(skills) {
    const container = document.getElementById('skills-section');
    if (!container || !skills || skills.length === 0) return;

    const skillsHTML = skills.map(skill => `<div class="skill-pill">${skill}</div>`).join('');

    container.innerHTML = `
      <div class="section-header">
        <h2 class="section-title">
          <i class="fas fa-code"></i>
          Technical Skills
        </h2>
        <p class="section-subtitle">Technologies and tools I work with</p>
      </div>
      <div class="skills-container">
        ${skillsHTML}
      </div>
    `;
  },

  // Render social links
  renderLinks(links) {
    const container = document.getElementById('links-container');
    if (!container || !links) return;

    const linksHTML = links.map(link => `
      <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="link-card">
        <div class="link-icon">
          <i class="${link.icon}"></i>
        </div>
        <div>
          <h3 class="link-title">${link.title}</h3>
          <p class="link-description">${link.description}</p>
        </div>
      </a>
    `).join('');

    container.innerHTML = linksHTML;
  }
};

// ============================================
// DATA LOADER
// ============================================

const DataLoader = {
  async loadData() {
    try {
      const response = await fetch('data/links.json');
      if (!response.ok) {
        throw new Error('Failed to load data');
      }
      return await response.json();
    } catch (error) {
      console.error('Error loading profile data:', error);
      this.showError();
      return null;
    }
  },

  showError() {
    const container = document.getElementById('links-container');
    if (container) {
      container.innerHTML = `
        <div class="error-message">
          <i class="fas fa-exclamation-circle"></i>
          <p>Unable to load profile data. Please try again later.</p>
        </div>
      `;
    }
  }
};

// ============================================
// APP INITIALIZATION
// ============================================

const App = {
  async init() {
    // Initialize theme
    ThemeManager.init();

    // Initialize toast
    Toast.init();

    // Setup theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => ThemeManager.toggle());
    }

    // Load and render data
    const data = await DataLoader.loadData();
    if (data) {

      // Render all sections
      ProfileRenderer.renderHero(data.profile);
      ProfileRenderer.renderStatus(data.profile);
      ProfileRenderer.renderAbout(data.about);
      ProfileRenderer.renderSkills(data.skills);
      ProfileRenderer.renderLinks(data.socialLinks);

      // Setup interactions
      this.setupInteractions(data.profile);
    }

    // Add loaded class for animations
    document.body.classList.add('loaded');
  },

  setupInteractions(profile) {
    this.setupCopyLink(profile.profileUrl);
    this.setupResumeDownload(profile.resumeUrl);
  },

  setupCopyLink(profileUrl) {
    const copyBtn = document.getElementById('copy-link-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        // Open GitHub repository in new tab
        window.open(profileUrl, '_blank');
        Toast.show('Opening GitHub repository! 🚀');
      });
    }
  },

  setupResumeDownload(resumeUrl) {
    const resumeBtn = document.getElementById('resume-btn');
    if (resumeBtn && resumeUrl) {
      resumeBtn.href = resumeUrl;
      resumeBtn.addEventListener('click', () => {
        Toast.show('Opening resume! 📄');
      });
    }
  }
};

// Start app when DOM is ready
document.addEventListener('DOMContentLoaded', () => App.init());
