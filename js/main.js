// Main application logic
class StudyPlatformApp {
    constructor() {
        this.currentTab = 'subjects';
        this.currentVideo = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadUserData();
        this.renderDashboard();
        this.renderSubjects();
        this.renderProgress();
        this.renderSchedule();
        this.renderSettings();
        this.applyTheme();
    }

    setupEventListeners() {
        // Tab navigation
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchTab(e.currentTarget.dataset.tab);
            });
        });

        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Study now button
        document.getElementById('studyNowBtn').addEventListener('click', () => {
            this.startStudySession();
        });

        // Schedule save button
        document.getElementById('saveScheduleBtn').addEventListener('click', () => {
            this.saveSchedule();
        });

        // Settings save button
        document.getElementById('saveSettingsBtn').addEventListener('click', () => {
            this.saveSettings();
        });

        // Modal close
        document.getElementById('closeVideoModal').addEventListener('click', () => {
            this.closeVideoModal();
        });

        // Complete video button
        document.getElementById('completeVideoBtn').addEventListener('click', () => {
            this.completeVideo();
        });

        // Close modal when clicking outside
        document.getElementById('videoModal').addEventListener('click', (e) => {
            if (e.target.id === 'videoModal') {
                this.closeVideoModal();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeVideoModal();
            }
        });
    }

    loadUserData() {
        const data = window.studyData.getAllData();
        
        // Update user name in header
        document.getElementById('userName').textContent = data.user.name;
        
        // Update settings form
        document.getElementById('userNameInput').value = data.user.name;
        document.getElementById('motivationalSounds').checked = data.settings.motivationalSounds;
        
        // Update schedule form
        document.getElementById('hoursPerDay').value = data.schedule.hoursPerDay;
        
        // Update preferred days checkboxes
        document.querySelectorAll('.days-checkbox input[type="checkbox"]').forEach(checkbox => {
            checkbox.checked = data.schedule.preferredDays.includes(checkbox.value);
        });
    }

    renderDashboard() {
        const data = window.studyData.getAllData();
        
        // Update streak
        document.getElementById('streakCount').textContent = data.streak.currentStreak;
        
        // Update overall progress
        const overallProgress = window.studyData.getOverallProgress();
        document.getElementById('overallProgress').textContent = `${overallProgress}%`;
        
        // Update today's time (placeholder - would need actual tracking)
        document.getElementById('todayTime').textContent = '0h';
    }

    renderSubjects() {
        const subjects = window.studyData.getSubjects();
        const subjectsGrid = document.getElementById('subjectsGrid');
        subjectsGrid.innerHTML = '';

        subjects.forEach(subject => {
            const videos = window.studyData.getVideosBySubject(subject);
            const progress = window.studyData.getSubjectProgress(subject);

            const subjectCard = document.createElement('div');
            subjectCard.className = 'subject-card';
            subjectCard.innerHTML = `
                <div class="subject-header">
                    <h3 class="subject-title">${subject}</h3>
                    <span class="subject-progress-percent">${progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${progress}%"></div>
                </div>
                <div class="videos-grid">
                    ${videos.map(video => this.createVideoCard(video, subject)).join('')}
                </div>
            `;

            subjectsGrid.appendChild(subjectCard);
        });
    }

    createVideoCard(video, subject) {
        const embedUrl = getYouTubeEmbedUrl(video.link);
        const isCompleted = video.status === 'concluido';

        return `
            <div class="video-card" onclick="app.openVideo('${subject}', '${video.id}')">
                <div class="video-card-header">
                    <h4 class="video-card-title">${video.titulo}</h4>
                    ${isCompleted ? '<i class="fas fa-check video-status-icon"></i>' : ''}
                </div>
                <p class="video-card-description">${video.descricao}</p>
                <div class="video-card-footer">
                    <span class="video-duration">⏱️ ${video.duracao}</span>
                    <button class="watch-btn" onclick="event.stopPropagation(); app.openVideo('${subject}', '${video.id}')">
                        <i class="fas fa-play"></i>
                        Assistir
                    </button>
                </div>
            </div>
        `;
    }

    renderProgress() {
        const subjects = window.studyData.getSubjects();
        const progressList = document.getElementById('progressList');
        progressList.innerHTML = '';

        subjects.forEach(subject => {
            const progress = window.studyData.getSubjectProgress(subject);
            
            const progressItem = document.createElement('div');
            progressItem.className = 'progress-item';
            progressItem.innerHTML = `
                <div class="progress-item-header">
                    <span class="progress-item-name">${subject}</span>
                    <span class="progress-item-percent">${progress}%</span>
                </div>
                <div class="progress-item-bar">
                    <div class="progress-item-fill" style="width: ${progress}%"></div>
                </div>
            `;

            progressList.appendChild(progressItem);
        });
    }

    renderSchedule() {
        const data = window.studyData.getAllData();
        const weeklySchedule = document.getElementById('weeklySchedule');
        
        const days = ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'];
        const preferredDays = data.schedule.preferredDays;
        const hoursPerDay = data.schedule.hoursPerDay;

        let scheduleHTML = '<div style="margin-top: 2rem;"><h3 style="margin-bottom: 1rem;">Sua Programação Semanal</h3><div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(100px, 1fr)); gap: 1rem;">';

        days.forEach(day => {
            const isSelected = preferredDays.includes(day);
            scheduleHTML += `
                <div style="background: ${isSelected ? 'rgba(37, 99, 235, 0.1)' : 'rgba(0,0,0,0.05)'}; padding: 1rem; border-radius: 8px; text-align: center; border-left: 4px solid ${isSelected ? '#2563eb' : '#e2e8f0'};">
                    <p style="font-weight: 600; margin-bottom: 0.5rem;">${day}</p>
                    <p style="font-size: 0.9rem; color: var(--text-secondary);">${isSelected ? hoursPerDay + 'h' : 'Descanso'}</p>
                </div>
            `;
        });

        scheduleHTML += '</div></div>';
        weeklySchedule.innerHTML = scheduleHTML;
    }

    renderSettings() {
        // Settings are already rendered in the HTML
    }

    switchTab(tabName) {
        // Hide all tabs
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
        });

        // Remove active class from all nav tabs
        document.querySelectorAll('.nav-tab').forEach(tab => {
            tab.classList.remove('active');
        });

        // Show selected tab
        document.getElementById(tabName).classList.add('active');

        // Add active class to clicked nav tab
        document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

        this.currentTab = tabName;
    }

    openVideo(subject, videoId) {
        const videos = window.studyData.getVideosBySubject(subject);
        const video = videos.find(v => v.id === videoId);

        if (video) {
            this.currentVideo = { video, subject };
            
            // Populate modal
            document.getElementById('videoTitle').textContent = video.titulo;
            document.getElementById('videoDescription').textContent = video.descricao;
            document.getElementById('videoDuration').textContent = video.duracao;
            
            const embedUrl = getYouTubeEmbedUrl(video.link);
            const player = document.getElementById('videoPlayer');
            player.src = embedUrl;

            // Update button state
            const completeBtn = document.getElementById('completeVideoBtn');
            if (video.status === 'concluido') {
                completeBtn.disabled = true;
                completeBtn.innerHTML = '<i class="fas fa-check"></i> Concluído';
            } else {
                completeBtn.disabled = false;
                completeBtn.innerHTML = '<i class="fas fa-check"></i> Marcar como Concluído';
            }

            // Show modal
            document.getElementById('videoModal').classList.add('active');
        }
    }

    closeVideoModal() {
        document.getElementById('videoModal').classList.remove('active');
        document.getElementById('videoPlayer').src = '';
        this.currentVideo = null;
    }

    completeVideo() {
        if (this.currentVideo) {
            const { video, subject } = this.currentVideo;
            window.studyData.updateVideoStatus(subject, video.id, 'concluido');
            
            // Update UI
            this.renderSubjects();
            this.renderProgress();
            this.renderDashboard();
            
            // Update button
            const completeBtn = document.getElementById('completeVideoBtn');
            completeBtn.disabled = true;
            completeBtn.innerHTML = '<i class="fas fa-check"></i> Concluído';
            
            // Play success sound
            playSound('success');
            showToast('Vídeo marcado como concluído!', 'success');
        }
    }

    startStudySession() {
        const subjects = window.studyData.getSubjects();
        
        // Find first incomplete video
        for (const subject of subjects) {
            const videos = window.studyData.getVideosBySubject(subject);
            const incompleteVideo = videos.find(v => v.status !== 'concluido');
            
            if (incompleteVideo) {
                this.openVideo(subject, incompleteVideo.id);
                return;
            }
        }
        
        showToast('Parabéns! Todos os vídeos foram concluídos!', 'success');
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        window.studyData.updateSettings({ theme: newTheme });
        
        // Update icon
        const icon = document.querySelector('.theme-toggle i');
        icon.className = newTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }

    applyTheme() {
        const theme = window.studyData.data.settings.theme;
        if (theme === 'dark') {
            document.documentElement.setAttribute('data-theme', 'dark');
            document.querySelector('.theme-toggle i').className = 'fas fa-sun';
        }
    }

    saveSchedule() {
        const hoursPerDay = document.getElementById('hoursPerDay').value;
        const preferredDays = [];
        
        document.querySelectorAll('.days-checkbox input[type="checkbox"]:checked').forEach(checkbox => {
            preferredDays.push(checkbox.value);
        });

        window.studyData.updateSchedule({
            hoursPerDay: parseInt(hoursPerDay),
            preferredDays: preferredDays
        });

        this.renderSchedule();
        showToast('Cronograma salvo com sucesso!', 'success');
    }

    saveSettings() {
        const userName = document.getElementById('userNameInput').value;
        const motivationalSounds = document.getElementById('motivationalSounds').checked;

        window.studyData.updateUser(userName);
        window.studyData.updateSettings({ motivationalSounds });

        document.getElementById('userName').textContent = userName;
        
        showToast('Configurações salvas com sucesso!', 'success');
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new StudyPlatformApp();
});
