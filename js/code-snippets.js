// js/code-snippets.js - Code copy and Challenge solutions

document.addEventListener('DOMContentLoaded', () => {
    // 1. Copy Code Buttons
    const codeBlocks = document.querySelectorAll('pre');
    
    codeBlocks.forEach((block) => {
        // Create copy button
        const button = document.createElement('button');
        button.className = 'btn-icon copy-btn';
        button.innerHTML = '<i class="fa-regular fa-copy"></i>';
        button.setAttribute('title', 'Copy code');
        
        // Position button
        block.style.position = 'relative';
        button.style.position = 'absolute';
        button.style.top = '0.5rem';
        button.style.right = '0.5rem';
        button.style.background = 'var(--bg-sidebar)';
        button.style.border = '1px solid var(--border-color)';
        
        block.appendChild(button);

        button.addEventListener('click', async () => {
            const code = block.querySelector('code').innerText;
            try {
                await navigator.clipboard.writeText(code);
                button.innerHTML = '<i class="fa-solid fa-check" style="color: var(--success);"></i>';
                setTimeout(() => {
                    button.innerHTML = '<i class="fa-regular fa-copy"></i>';
                }, 2000);
            } catch (err) {
                console.error('Failed to copy text: ', err);
            }
        });
    });

    // 2. Challenge Solutions Toggle
    const solutionBtns = document.querySelectorAll('.toggle-solution-btn');
    solutionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const solutionDiv = document.getElementById(targetId);
            
            if (solutionDiv.style.display === 'none' || solutionDiv.style.display === '') {
                solutionDiv.style.display = 'block';
                btn.innerHTML = '<i class="fa-solid fa-eye-slash"></i> Hide Solution';
            } else {
                solutionDiv.style.display = 'none';
                btn.innerHTML = '<i class="fa-solid fa-eye"></i> Show Solution';
            }
        });
    });
});
