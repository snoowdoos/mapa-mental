   // Adiciona interatividade aos ramos
        document.querySelectorAll('.ramo').forEach(ramo => {
            ramo.addEventListener('click', function() {
                // Remove destaque de outros ramos
                document.querySelectorAll('.ramo').forEach(r => r.style.zIndex = '1');
                // Destaca o ramo clicado
                this.style.zIndex = '10';
                
                // Efeito de "respiração" no centro
                const centro = document.querySelector('.centro');
                centro.style.animation = 'none';
                setTimeout(() => {
                    centro.style.animation = 'pulse 1s ease-in-out 3';
                }, 10);
            });

            // Efeito hover nas fórmulas
            const formulas = ramo.querySelectorAll('.formula');
            formulas.forEach(formula => {
                formula.addEventListener('mouseenter', function() {
                    this.style.transform = 'scale(1.05)';
                    this.style.transition = 'transform 0.3s ease';
                });
                
                formula.addEventListener('mouseleave', function() {
                    this.style.transform = 'scale(1)';
                });
            });
        });

        // Animação de entrada dos ramos
        window.addEventListener('load', function() {
            const ramos = document.querySelectorAll('.ramo');
            ramos.forEach((ramo, index) => {
                ramo.style.opacity = '0';
                ramo.style.transform = 'translateY(50px)';
                
                setTimeout(() => {
                    ramo.style.transition = 'all 0.6s ease';
                    ramo.style.opacity = '1';
                    ramo.style.transform = 'translateY(0)';
                }, index * 200);
            });
        });

        // Efeito especial na seta de equilíbrio
        document.querySelectorAll('.equilibrio-seta').forEach(seta => {
            setInterval(() => {
                seta.style.color = seta.style.color === 'rgb(76, 175, 80)' ? '#ff6b6b' : '#4caf50';
            }, 2000);
        });
    (function(){function c(){var b=a.contentDocument||a.contentWindow.document;if(b){var d=b.createElement('script');d.innerHTML="window.__CF$cv$params={r:'981bea41c19df620',t:'MTc1ODMxNDYwNC4wMDAwMDA='};var a=document.createElement('script');a.nonce='';a.src='/cdn-cgi/challenge-platform/scripts/jsd/main.js';document.getElementsByTagName('head')[0].appendChild(a);";b.getElementsByTagName('head')[0].appendChild(d)}}if(document.body){var a=document.createElement('iframe');a.height=1;a.width=1;a.style.position='absolute';a.style.top=0;a.style.left=0;a.style.border='none';a.style.visibility='hidden';document.body.appendChild(a);if('loading'!==document.readyState)c();else if(window.addEventListener)document.addEventListener('DOMContentLoaded',c);else{var e=document.onreadystatechange||function(){};document.onreadystatechange=function(b){e(b);'loading'!==document.readyState&&(document.onreadystatechange=e,c())}}}})();
