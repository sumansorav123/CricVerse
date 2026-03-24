        // custom cursor + interactive mouse trail
        const cursor = document.querySelector('.cursor');
        const follower = document.querySelector('.cursor-follower');
        if (cursor && follower) {
            document.addEventListener('mousemove', (e) => {
                cursor.style.left = e.clientX + 'px';
                cursor.style.top = e.clientY + 'px';
                follower.style.left = e.clientX + 'px';
                follower.style.top = e.clientY + 'px';
            });
            document.addEventListener('mouseleave', () => {
                cursor.style.opacity = '0';
                follower.style.opacity = '0';
            });
            document.addEventListener('mouseenter', () => {
                cursor.style.opacity = '1';
                follower.style.opacity = '1';
            });
        }

        // header scroll effect
        const header = document.getElementById('header');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Watch live button toast + ripple effect
        const watchBtn = document.getElementById('watchNowBtn');
        if (watchBtn) {
            watchBtn.addEventListener('click', (e) => {
                e.preventDefault();
                showToast("🏏 Launching CricVerse Live Stream — Stay tuned for ball-by-ball drama!", "#3b82f6");
                // also simulate dynamic action
            });
        }

        // Utility toast
        function showToast(message, borderColor = "#3b82f6") {
            const existingToast = document.querySelector('.toast-message');
            if(existingToast) existingToast.remove();
            const toast = document.createElement('div');
            toast.className = 'toast-message';
            toast.style.borderLeftColor = borderColor;
            toast.innerHTML = `<i class="fas fa-bell"></i> ${message}`;
            document.body.appendChild(toast);
            setTimeout(() => {
                toast.style.opacity = '0';
                setTimeout(() => toast.remove(), 300);
            }, 3500);
        }

        // attach hover magnetic effect on match cards (modern micro-interaction)
        const cards = document.querySelectorAll('.match-card');
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                card.style.setProperty('--x', `${x}%`);
                card.style.setProperty('--y', `${y}%`);
            });
            card.addEventListener('click', () => {
                const matchName = card.querySelector('.match-meta p')?.innerText || "Match";
                showToast(`🎯 Opening detailed scorecard for ${matchName} — enhanced stats incoming!`, "#f97316");
            });
        });

        // live stats aggregator: compute total runs, wickets from matches data (jinja2 loops -> we can embed javascript data)
        // extract match data from dom
        function updateLiveStats() {
            let totalRuns = 0;
            let totalWickets = 0;
            let liveCount = 0;
            const matchCards = document.querySelectorAll('.match-card');
            matchCards.forEach(card => {
                const statusSpan = card.querySelector('.match-status');
                const isLive = statusSpan && statusSpan.innerText.includes('● LIVE');
                if(isLive) liveCount++;
                // team scores extraction: each team-score element contains runs/wickets
                const scoreDivs = card.querySelectorAll('.team-score');
                scoreDivs.forEach(scoreDiv => {
                    const text = scoreDiv.innerText;
                    if(text && text.includes('/')) {
                        const parts = text.split('/');
                        const runs = parseInt(parts[0]);
                        const wkts = parseInt(parts[1]);
                        if(!isNaN(runs)) totalRuns += runs;
                        if(!isNaN(wkts)) totalWickets += wkts;
                    }
                });
            });
            const runsSpan = document.getElementById('totalRunsAnim');
            const wktsSpan = document.getElementById('totalWicketsAnim');
            const liveSpan = document.getElementById('liveMatchesCount');
            if(runsSpan) runsSpan.innerText = totalRuns.toLocaleString();
            if(wktsSpan) wktsSpan.innerText = totalWickets;
            if(liveSpan) liveSpan.innerText = liveCount;
        }
        // after page fully loaded compute stats (since matches are from jinja)
        window.addEventListener('DOMContentLoaded', () => {
            updateLiveStats();
            // small animation for hero badge dynamic pulse
            const heroBadge = document.querySelector('.hero-badge');
            if(heroBadge) {
                setInterval(() => {
                    heroBadge.style.transform = 'scale(1.02)';
                    setTimeout(() => { if(heroBadge) heroBadge.style.transform = 'scale(1)'; }, 400);
                }, 4000);
            }
        });

        // extra: parallax floating effect for banner (optional)
        window.addEventListener('scroll', () => {
            const banner = document.querySelector('.hero-banner img');
            if(banner && window.scrollY < window.innerHeight) {
                const scrolled = window.scrollY * 0.3;
                banner.style.transform = `scale(1.08) translateY(${scrolled * 0.05}px)`;
            }
        });

        // simulate realtime micro update on score for demo (just for interactive feel)
        setInterval(() => {
            const liveCountSpan = document.getElementById('liveMatchesCount');
            if(liveCountSpan && parseInt(liveCountSpan.innerText) > 0) {
                // subtle shimmer effect
                const liveBadges = document.querySelectorAll('.match-status');
                liveBadges.forEach(badge => {
                    if(badge.innerText.includes('● LIVE')) {
                        badge.style.boxShadow = '0 0 6px #ef4444';
                        setTimeout(() => { if(badge) badge.style.boxShadow = 'none'; }, 800);
                    }
                });
            }
        }, 5000);