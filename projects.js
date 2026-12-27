function loadProjects(attempt) {
    attempt = attempt || 1;
    const maxAttempts = 4;

    fetch('projects.json')
        .then(res => {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            return res.json();
        })
        .then(projects => {
            const featuredContainer = document.getElementById("featured-projects-grid");
            const allProjectsContainer = document.getElementById("all-projects-grid");

            const featuredTitles = [
                "computational mechanics engine <i class='devicon-cplusplus-plain'></i>",
                "adaptive monte carlo engine <i class='devicon-cplusplus-plain'></i>",
                "continuumx <i class='fab fa-python'></i> <i class='devicon-cplusplus-plain'></i>"
            ];

            const createCard = (p) => {
                const card = document.createElement("div");
                card.className = "project-card";

                let repoLinks = "";
                if (p.repos) {
                    repoLinks = p.repos.map(r =>
                        `<a href="${r.url}" class="highlight-link" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> ${r.name} Repo</a>`
                    ).join(" | ");
                } else if (p.repo) {
                    repoLinks = `<a href="${p.repo}" class="highlight-link" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> repo</a>`;
                }

                const siteLink = p.link ? `<a href="${p.link}" class="highlight-link" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-arrow-up-right-from-square"></i> visit site</a>` : "";

                const overviewHtml = `<button class="mini-btn overview-btn"><i class="fa-solid fa-circle-info"></i> overview</button>`;

                const tmp = document.createElement('div');
                tmp.innerHTML = p.title;
                const name = tmp.textContent.trim();
                const stack = [...tmp.querySelectorAll('i')].map(i => i.outerHTML).join('');
                // deterministic mode-shape plot, seeded by the project name
                const seed = [...name].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 997, 7);
                const plot = [0, 1, 2, 3, 4].map(k => `<polyline points="${Array.from({ length: 41 }, (_, x) =>
          `
                    $ {
                        x * 8
                    }, $ {
                        (8 + k * 9 + Math.sin(x / 40 * Math.PI * (2 + seed % 4)) * Math.sin((k + 1) / 6 * Math.PI) * (6 + seed % 7) * Math.cos(k * (seed % 3) * .4)).toFixed(1)
                    }
                    `).join(' ')}"/>`).join('');
                const uid = 'pc' + seed + Math.random().toString(36).slice(2, 7);

                card.innerHTML = `
          <div class="pc-plot">
            <svg viewBox="0 0 320 52" preserveAspectRatio="none" aria-hidden="true">${plot}</svg>
            <span class="pc-stack">${stack}</span>
            ${p.inProgress ? '<span class="pc-wip">in progress</span>' : ''}
          </div>
          <h3>${name}</h3>
          ${p.tag ? `<div class="pc-meta">${p.tag}</div>` : ''}
          <div class="pc-tabs">
            <button type="button" aria-pressed="true" aria-controls="${uid}a">summary</button>
            <button type="button" aria-pressed="false" aria-controls="${uid}b">deeper dive</button>
          </div>
          <div class="pc-panels">
            <p id="${uid}a">${p.description}</p>
            <p id="${uid}b" class="off">${p.techSpecs || 'no technical notes for this project yet.'}</p>
          </div>
          <div class="pc-foot">${overviewHtml}${repoLinks.replaceAll(' | ', '')}${siteLink}</div>
        `;

                const tabs = card.querySelectorAll('.pc-tabs button');
                tabs.forEach(tab => tab.addEventListener('click', () => tabs.forEach(t => {
                    t.setAttribute('aria-pressed', t === tab);
                    card.querySelector('#' + t.getAttribute('aria-controls')).classList.toggle('off', t !== tab);
                })));

                const overviewBtn = card.querySelector('.overview-btn');
                if (overviewBtn) {
                    overviewBtn.addEventListener('click', (e) => {
                        e.stopPropagation();
                        if (window.openOverviewModal) {
                            window.openOverviewModal(
                                p.title,
                                p.description,
                                p.why || "",
                                p.learned || "",
                                p.challenges || ""
                            );
                        }
                    });
                }

                return card;
            };

            // Clear any previous cards if retrying
            if (featuredContainer) featuredContainer.innerHTML = '';
            if (allProjectsContainer) allProjectsContainer.innerHTML = '';

            projects.forEach(p => {
                if (allProjectsContainer) {
                    allProjectsContainer.appendChild(createCard(p));
                }
                if (featuredContainer && featuredTitles.includes(p.title)) {
                    featuredContainer.appendChild(createCard(p));
                }
            });

            window.__projectsData = projects;
            if (window.initLabSpotlight) window.initLabSpotlight();
        })
        .catch(err => {
            console.error("Error loading projects.json (attempt " + attempt + "):", err);
            if (attempt < maxAttempts) {
                setTimeout(() => loadProjects(attempt + 1), 400 * attempt);
            } else {
                // Final failure — stop the "loading…" placeholders
                window.__projectsData = window.__projectsData || [];
                const titleEl = document.getElementById('lab-project-title');
                const simTitle = document.getElementById('lab-sim-title');
                if (titleEl && titleEl.textContent.includes('loading')) {
                    titleEl.textContent = 'projects unavailable';
                }
                if (simTitle && simTitle.textContent.includes('loading')) {
                    // sim may still load from script.js
                }
                if (window.initLabSpotlight) window.initLabSpotlight();
            }
        });
}

loadProjects(1);
