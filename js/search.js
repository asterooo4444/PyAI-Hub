// js/search.js - Global Search Logic

document.addEventListener('DOMContentLoaded', () => {
    // Search Index Database
    const searchIndex = [
        { title: 'Python Mastery', url: '/pages/python/index.html', type: 'Path' },
        { title: 'Variables & Data Types', url: '/pages/python/variables.html', type: 'Python Topic' },
        { title: 'Input & Output', url: '/pages/python/index.html', type: 'Python Topic' },
        { title: 'Operators', url: '/pages/python/index.html', type: 'Python Topic' },
        { title: 'Loops (For/While)', url: '/pages/python/index.html', type: 'Python Topic' },
        { title: 'Object Oriented Programming', url: '/pages/python/index.html', type: 'Python Topic' },
        { title: 'AI & Data Science', url: '/pages/ai/index.html', type: 'Path' },
        { title: 'NumPy Basics', url: '/pages/ai/index.html', type: 'AI Topic' },
        { title: 'Pandas & Data Cleaning', url: '/pages/ai/index.html', type: 'AI Topic' },
        { title: 'Machine Learning Basics', url: '/pages/ai/index.html', type: 'AI Topic' },
        { title: 'Coding Challenges', url: '/pages/challenges.html', type: 'Practice' },
        { title: 'Interview Prep', url: '/pages/interview.html', type: 'Practice' },
        { title: 'Projects', url: '/pages/projects.html', type: 'Practice' }
    ];

    const searchInputs = document.querySelectorAll('.search-input');
    
    // Add CSS for search dropdown globally
    const style = document.createElement('style');
    style.innerHTML = `
        .search-item {
            display: block;
            padding: 0.75rem 1rem;
            text-decoration: none;
            color: var(--text-main);
            border-bottom: 1px solid var(--border-color);
            transition: background 0.2s;
        }
        .search-item:last-child { border-bottom: none; }
        .search-item:hover { background: var(--bg-main); color: var(--primary); }
        .search-type { font-size: 0.7rem; color: var(--primary); text-transform: uppercase; display: block; margin-bottom: 0.2rem; font-weight: bold; }
    `;
    document.head.appendChild(style);

    searchInputs.forEach(input => {
        // Create results container
        const resultsContainer = document.createElement('div');
        resultsContainer.className = 'search-results';
        resultsContainer.style.position = 'absolute';
        resultsContainer.style.top = '100%';
        resultsContainer.style.left = '0';
        resultsContainer.style.width = '100%';
        resultsContainer.style.backgroundColor = 'var(--bg-card)';
        resultsContainer.style.border = '1px solid var(--border-color)';
        resultsContainer.style.borderRadius = 'var(--radius-md)';
        resultsContainer.style.marginTop = '0.5rem';
        resultsContainer.style.boxShadow = 'var(--shadow-md)';
        resultsContainer.style.display = 'none';
        resultsContainer.style.zIndex = '1000';
        resultsContainer.style.maxHeight = '350px';
        resultsContainer.style.overflowY = 'auto';
        
        input.parentElement.appendChild(resultsContainer);
        input.parentElement.style.position = 'relative';

        input.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase().trim();
            resultsContainer.innerHTML = '';
            
            if (query.length < 1) {
                resultsContainer.style.display = 'none';
                return;
            }

            // Filter results
            const results = searchIndex.filter(item => item.title.toLowerCase().includes(query));
            
            if (results.length > 0) {
                results.forEach(res => {
                    const link = document.createElement('a');
                    
                    // Determine correct path relative to current URL (Hack for no backend)
                    let finalUrl = res.url;
                    if (window.location.protocol === 'file:') {
                        const pathParts = window.location.pathname.split('/');
                        const rootIndex = pathParts.findIndex(p => decodeURIComponent(p).includes('موقع تحديات'));
                        const depthCount = pathParts.length - rootIndex - 2; 
                        const prefix = depthCount > 0 ? '../'.repeat(depthCount) : './';
                        finalUrl = prefix + res.url.replace(/^\//, '');
                    } else {
                        // For localhost servers
                        const prefix = '/';
                        finalUrl = prefix + res.url.replace(/^\//, '');
                    }

                    link.href = finalUrl;
                    link.className = 'search-item';
                    link.innerHTML = `<span class="search-type">${res.type}</span><strong>${res.title}</strong>`;
                    resultsContainer.appendChild(link);
                });
                resultsContainer.style.display = 'block';
            } else {
                const isAr = localStorage.getItem('lang') === 'ar';
                const emptyText = isAr ? 'لم يتم العثور على نتائج' : 'No results found';
                resultsContainer.innerHTML = `<div style="padding: 1rem; color: var(--text-muted); text-align: center;">${emptyText}</div>`;
                resultsContainer.style.display = 'block';
            }
        });

        // Hide when clicking outside
        document.addEventListener('click', (e) => {
            if (!input.contains(e.target) && !resultsContainer.contains(e.target)) {
                resultsContainer.style.display = 'none';
            }
        });
    });
});
