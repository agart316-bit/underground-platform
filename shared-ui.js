(() => {
    document.querySelectorAll('[data-tab-group]').forEach((group) => {
        group.addEventListener('click', (event) => {
            const chip = event.target.closest('.filter-chip');
            if (!chip || !group.contains(chip)) {
                return;
            }

            if (chip.tagName === 'A') {
                event.preventDefault();
            }

            group.querySelectorAll('.filter-chip').forEach((item) => item.classList.remove('active'));
            chip.classList.add('active');
        });
    });

    document.querySelectorAll('.card-heart').forEach((heart) => {
        heart.addEventListener('click', (event) => {
            event.stopPropagation();
            const liked = heart.classList.toggle('liked');
            heart.setAttribute('aria-pressed', liked ? 'true' : 'false');
            heart.textContent = liked ? '♥' : '♡';
        });
    });

    // Shared modal setup helper
    function setupModal(overlayId, modalId) {
        const overlay = document.getElementById(overlayId);
        const modal   = document.getElementById(modalId);
        if (!overlay || !modal) return null;

        function close() {
            overlay.classList.remove('is-open');
            document.body.style.overflow = '';
        }

        overlay.addEventListener('click', (e) => {
            if (!modal.contains(e.target)) close();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('is-open')) close();
        });

        const heart = modal.querySelector('.feed-modal-heart');
        if (heart) {
            heart.addEventListener('click', () => {
                const liked = heart.classList.toggle('liked');
                heart.setAttribute('aria-pressed', liked ? 'true' : 'false');
                heart.textContent = liked ? '♥' : '♡';
            });
        }

        return overlay;
    }

    // Event board overlay modal
    const eventOverlay = setupModal('eventOverlay', 'eventModal');

    if (eventOverlay) {
        const eventModalCategory = document.getElementById('eventModalCategory');
        const eventModalTitle    = document.getElementById('eventModalTitle');
        const eventModalMeta     = document.getElementById('eventModalMeta');
        const eventModalStats    = document.getElementById('eventModalStats');

        function openEventModal(card) {
            const back = card.querySelector('.wide-card-back');
            if (!back) return;
            eventModalCategory.textContent = back.querySelector('.wide-card-category')?.textContent || '';
            eventModalTitle.textContent    = back.querySelector('.wide-card-title')?.textContent    || '';
            eventModalMeta.textContent     = back.querySelector('.wide-card-meta')?.textContent     || '';
            eventModalStats.textContent    = back.querySelector('.wide-card-extra')?.textContent    || '';
            eventOverlay.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        }

        document.querySelectorAll('.wide-card').forEach((card) => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.card-heart')) return;
                openEventModal(card);
            });
        });
    }

    // Feed card overlay modal
    const feedOverlay = setupModal('feedOverlay', 'feedModal');

    if (feedOverlay) {
        const modalCategory = document.getElementById('modalCategory');
        const modalTitle    = document.getElementById('modalTitle');
        const modalMeta     = document.getElementById('modalMeta');
        const modalStats    = document.getElementById('modalStats');

        function openModal(card) {
            const back = card.querySelector('.square-card-back');
            if (!back) return;
            modalCategory.textContent = back.querySelector('.square-card-category')?.textContent || '';
            modalTitle.textContent    = back.querySelector('.square-card-title')?.textContent    || '';
            modalMeta.textContent     = back.querySelector('.square-card-meta')?.textContent     || '';
            modalStats.textContent    = back.querySelector('.square-card-stats')?.textContent    || '';
            feedOverlay.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        }

        document.querySelectorAll('.square-card').forEach((card) => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.card-heart')) return;
                openModal(card);
            });
        });
    }

    // Collab card overlay modal
    const collabOverlay = setupModal('collabOverlay', 'collabModal');

    if (collabOverlay) {
        const collabModalCategory = document.getElementById('collabModalCategory');
        const collabModalTitle    = document.getElementById('collabModalTitle');
        const collabModalMeta     = document.getElementById('collabModalMeta');
        const collabModalStats    = document.getElementById('collabModalStats');

        function openCollabModal(card) {
            const back = card.querySelector('.square-card-back');
            if (!back) return;
            collabModalCategory.textContent = back.querySelector('.square-card-category')?.textContent || '';
            collabModalTitle.textContent    = back.querySelector('.square-card-title')?.textContent    || '';
            collabModalMeta.textContent     = back.querySelector('.square-card-meta')?.textContent     || '';
            collabModalStats.textContent    = back.querySelector('.square-card-stats')?.textContent    || '';
            collabOverlay.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        }

        document.querySelectorAll('.square-card').forEach((card) => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.card-heart')) return;
                openCollabModal(card);
            });
        });
    }

    // Map resource overlay modal
    const mapOverlay = setupModal('mapOverlay', 'mapModal');

    if (mapOverlay) {
        const mapModalCategory = document.getElementById('mapModalCategory');
        const mapModalTitle    = document.getElementById('mapModalTitle');
        const mapModalMeta     = document.getElementById('mapModalMeta');
        const mapModalStats    = document.getElementById('mapModalStats');

        function openMapModal(card) {
            const back = card.querySelector('.wide-card-back');
            if (!back) return;
            mapModalCategory.textContent = back.querySelector('.wide-card-category')?.textContent || '';
            mapModalTitle.textContent    = back.querySelector('.wide-card-title')?.textContent    || '';
            mapModalMeta.textContent     = back.querySelector('.wide-card-meta')?.textContent     || '';
            mapModalStats.textContent    = back.querySelector('.wide-card-extra')?.textContent    || '';
            mapOverlay.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        }

        document.querySelectorAll('.wide-card').forEach((card) => {
            card.addEventListener('click', (e) => {
                if (e.target.closest('.card-heart')) return;
                openMapModal(card);
            });
        });
    }
})();
