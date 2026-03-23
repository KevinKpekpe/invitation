document.addEventListener('DOMContentLoaded', () => {
    const card = document.querySelector('.invitation-card');
    
    // Smooth entrance
    setTimeout(() => {
        card.classList.add('show');
    }, 300);

    // Subtle perspective shift on mouse move
    const container = document.querySelector('.container');
    
    container.addEventListener('mousemove', (e) => {
        if (window.innerWidth < 850) return; // Disable on mobile

        const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
        
        card.style.transform = `rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
    });

    // Reset perspective on mouse leave
    container.addEventListener('mouseleave', () => {
        card.style.transform = `rotateY(0deg) rotateX(0deg)`;
        card.style.transition = 'all 0.5s ease';
    });

    container.addEventListener('mouseenter', () => {
        card.style.transition = 'none';
    });

    // PDF Generation
    const downloadBtn = document.getElementById('downloadPdf');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', () => {
            const element = document.querySelector('.container');
            
            // Options for html2pdf
            const opt = {
                margin:       0,
                filename:     'Invitation_Renato_Rania.pdf',
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { 
                    scale: 2, 
                    useCORS: true, 
                    letterRendering: true,
                    backgroundColor: '#050505'
                },
                jsPDF:        { unit: 'in', format: 'letter', orientation: 'landscape' }
            };

            // If mobile, change orientation
            if (window.innerWidth < 850) {
                opt.jsPDF.orientation = 'portrait';
                opt.jsPDF.format = 'a4';
            }

            // Generate PDF
            html2pdf().set(opt).from(element).save();
        });
    }
});
