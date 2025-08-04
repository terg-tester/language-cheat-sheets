document.addEventListener('DOMContentLoaded', function() {
    const menuLinks = document.querySelectorAll('.sidebar a[data-content]');
    const contentSections = document.querySelectorAll('.content section');
    const sidebar = document.querySelector('.sidebar');
    const menuToggle = document.getElementById('menu-toggle');
    const overlay = document.querySelector('.overlay');

    function showContent(targetId) {
        contentSections.forEach(section => section.classList.remove('active'));
        const targetSection = document.getElementById(targetId);
        
        if (targetSection) {
            targetSection.classList.add('active');
            // Scroll into view logic
            targetSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
            const pocetna = document.getElementById('pocetna');
            if(pocetna) pocetna.classList.add('active');
        }

        menuLinks.forEach(link => {
            link.classList.remove('active');
            if (link.dataset.content === targetId) {
                link.classList.add('active');
            }
        });
        // Close mobile menu after selection
        if (sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
        }
    }

    menuLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.dataset.content;
            // We don't push to history, as it complicates mobile back button
            // history.pushState(null, '', `#${targetId}`);
            showContent(targetId);
        });
    });

    // --- Mobile Menu Toggle ---
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    });

    overlay.addEventListener('click', () => {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    });

    // --- Dictionary Logic ---
    let hr_de = {};
    let wordCount = 0;
    try {
        wordCount = Object.keys(rjecnik_de_hr).length;
        for (const [key, value] of Object.entries(rjecnik_de_hr)) {
            if (typeof value === 'object' && value.hr) {
                 hr_de[value.hr.split(",")[0].trim()] = key;
            } else { hr_de[value] = key; }
        }
    } catch (e) { console.error("Greška: rječnik 'rjecnik_de_hr' nije pronađen.", e); }

    let searchDirectionIsDeToHr = true;
    const modal = document.getElementById('dictionary-modal');
    const openBtn = document.getElementById('open-dictionary');
    const closeBtn = document.getElementById('close-dictionary');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    const directionToggle = document.getElementById('direction-toggle');
    const directionFrom = document.getElementById('direction-from');
    const directionTo = document.getElementById('direction-to');
    const wordCountSpan = document.getElementById('word-count');

    if(wordCountSpan) wordCountSpan.textContent = `(${wordCount} unosa)`;

    function search() {
        const query = searchInput.value.toLowerCase().trim();
        searchResults.innerHTML = '';
        if (query.length < 1) return;
        const sourceDictionary = searchDirectionIsDeToHr ? rjecnik_de_hr : hr_de;
        let found = 0;
        for (const key in sourceDictionary) {
            if (key.toLowerCase().startsWith(query)) {
                const value = sourceDictionary[key];
                const resultDiv = document.createElement('div');
                let displayValue = "";
                if(searchDirectionIsDeToHr) {
                    const sourceEntry = rjecnik_de_hr[key];
                    displayValue = sourceEntry.hr ? `${sourceEntry.hr}` : sourceEntry;
                } else { displayValue = value; }
                resultDiv.innerHTML = `<strong>${key}</strong>: ${displayValue}`;
                searchResults.appendChild(resultDiv);
                found++;
                if (found >= 10) break;
            }
        }
        if (found === 0) { searchResults.innerHTML = '<div>Nema rezultata.</div>'; }
    }

    if(openBtn) openBtn.addEventListener('click', (e) => { e.preventDefault(); modal.style.display = 'flex'; searchInput.focus(); });
    if(closeBtn) closeBtn.addEventListener('click', () => modal.style.display = 'none');
    if(modal) modal.addEventListener('click', (e) => { if (e.target === modal) { modal.style.display = 'none'; } });
    if(searchInput) searchInput.addEventListener('input', search);
    if(directionToggle) directionToggle.addEventListener('change', () => {
        searchDirectionIsDeToHr = !directionToggle.checked;
        directionFrom.textContent = searchDirectionIsDeToHr ? 'DE' : 'HR';
        directionTo.textContent = searchDirectionIsDeToHr ? 'HR' : 'DE';
        searchInput.value = '';
        searchResults.innerHTML = '';
        searchInput.focus();
    });

    // --- Initial Load ---
    const initialTargetId = 'pocetna'; // Always start at pocetna
    showContent(initialTargetId);
});