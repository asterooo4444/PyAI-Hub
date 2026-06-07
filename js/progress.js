// js/progress.js - LocalStorage progress tracking

document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize Progress Object
    let progressData = JSON.parse(localStorage.getItem('pyai_progress')) || {
        python: [],
        ai: [],
        challenges: []
    };

    // 2. Mark/Unmark Lesson as Complete
    const completeBtn = document.getElementById('mark-complete-btn');
    if (completeBtn) {
        const lessonId = completeBtn.getAttribute('data-lesson-id');
        const category = completeBtn.getAttribute('data-category'); // e.g., 'python'
        
        // Check if already completed
        if (progressData[category] && progressData[category].includes(lessonId)) {
            setButtonCompleted(completeBtn);
        }

        completeBtn.addEventListener('click', () => {
            if (!progressData[category].includes(lessonId)) {
                progressData[category].push(lessonId);
                localStorage.setItem('pyai_progress', JSON.stringify(progressData));
                setButtonCompleted(completeBtn);
            } else {
                progressData[category] = progressData[category].filter(id => id !== lessonId);
                localStorage.setItem('pyai_progress', JSON.stringify(progressData));
                setButtonIncomplete(completeBtn);
            }
            updateGlobalProgress();
            updateSidebarChecks();
        });
    }

    function setButtonCompleted(btn) {
        const isAr = localStorage.getItem('lang') === 'ar';
        btn.innerHTML = isAr ? '<i class="fa-solid fa-check-circle"></i> مكتمل' : '<i class="fa-solid fa-check-circle"></i> Completed';
        btn.classList.remove('btn-primary');
        btn.style.backgroundColor = 'var(--success)';
        btn.style.color = 'white';
    }

    function setButtonIncomplete(btn) {
        const isAr = localStorage.getItem('lang') === 'ar';
        btn.innerHTML = isAr ? 'تحديد كمكتمل' : 'Mark as Complete';
        btn.classList.add('btn-primary');
        btn.style.backgroundColor = '';
        btn.style.color = '';
    }

    // 3. Update Global Progress Bars (if on Dashboard)
    function updateGlobalProgress() {
        const isAr = localStorage.getItem('lang') === 'ar';
        const pythonProgressBar = document.getElementById('python-progress-bar');
        const pythonProgressText = document.getElementById('python-progress-text');
        
        if (pythonProgressBar && pythonProgressText) {
            const totalPythonLessons = 17; // Based on requirements
            const completedPython = progressData.python.length;
            const percentage = Math.round((completedPython / totalPythonLessons) * 100);
            
            pythonProgressBar.style.width = percentage + '%';
            pythonProgressText.innerText = isAr ? percentage + '% مكتمل' : percentage + '% Complete';
        }

        const aiProgressBar = document.getElementById('ai-progress-bar');
        const aiProgressText = document.getElementById('ai-progress-text');
        
        if (aiProgressBar && aiProgressText) {
            const totalAILessons = 7; 
            const completedAI = progressData.ai.length;
            const percentageAI = Math.round((completedAI / totalAILessons) * 100);
            
            aiProgressBar.style.width = percentageAI + '%';
            aiProgressText.innerText = isAr ? percentageAI + '% مكتمل' : percentageAI + '% Complete';
        }
    }

    // Run once on load for dashboards
    updateGlobalProgress();
    
    // 4. Update Sidebar & Dashboard Checks
    function updateSidebarChecks() {
        const checkLinks = document.querySelectorAll('.nav-item[data-lesson-id]');
        checkLinks.forEach(link => {
            const lessonId = link.getAttribute('data-lesson-id');
            const category = link.getAttribute('data-category');
            const icon = link.querySelector('.fa-circle-check');
            if (icon) {
                if (progressData[category] && progressData[category].includes(lessonId)) {
                    icon.style.color = 'var(--success)';
                } else {
                    icon.style.color = '';
                }
            }
        });
    }

    updateSidebarChecks();
});
