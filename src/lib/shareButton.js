(() => {
    // Prevent duplicate installations
    if (window.__potentiaShareInstalled) return;
    window.__potentiaShareInstalled = true;


const SHARE_OPTIONS = [
    {
        name: 'Scratch',
        description: 'Reach the official Scratch community. Note: Only works with standard Scratch blocks—projects using CattyMod or TurboWarp extensions will not load.',
        icon: 'https://cattymod.app/assets/scratch.svg',
        url: 'https://scratch.mit.edu'
    },
	{
        name: 'PenguinMod',
        description: 'Publish to PenguinMod with a better support. Note: Only supports Scratch, PenguinMod and TurboWarp extensions.',
        icon: 'https://cattymod.app/assets/penguinmod.svg',
        url: 'https://penguinmod.com/'
    },
    {
        name: 'CattyMod',
        description: 'Publish directly to the CattyMod community with full support for all CattyMod extensions, custom stage sizes, and advanced features.',
        icon: 'https://cattymod.app/assets/cattymod.svg',
        url: 'https://cattymod.app/explore'
    },
    {
        name: 'TurboWarp',
        description: 'Generate a temporary link for quick previews and demos. Note: Supports standard Scratch and TurboWarp extensions only.',
        icon: 'https://cattymod.app/assets/turbowarp.svg',
        url: 'https://share.turbowarp.org'
    }
];

    const INDIGO = '#4800cc';
    const BLUE = '#4C97FF';
    const CYAN = '#00c3ff';
    const ORANGE = '#FF8C1A';

    let button;
    let overlay;
    let observer;
    let selected = null;

    const reducedMotion = window.matchMedia(
        '(prefers-reduced-motion: reduce)'
    );

    const style = document.createElement('style');

    style.textContent = `
        @keyframes potentiaOverlayIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }

        @keyframes potentiaOverlayOut {
            from { opacity: 1; }
            to { opacity: 0; }
        }

        @keyframes potentiaModalIn {
            from {
                opacity: 0;
                transform: translateY(18px) scale(.96);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        @keyframes potentiaModalOut {
            from {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
            to {
                opacity: 0;
                transform: translateY(12px) scale(.97);
            }
        }

        @keyframes potentiaCardIn {
            from {
                opacity: 0;
                transform: translateY(12px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        .potentia-share-card {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 14px;
            border: 2px solid #ddd;
            border-radius: 12px;
            cursor: pointer;
            transition:
                transform .2s ease,
                border-color .2s ease,
                background .2s ease,
                box-shadow .2s ease;
            text-align: left;
            background: white;
            color: #333;
            width: 100%;
            box-sizing: border-box;
        }

        .potentia-share-card:hover {
            transform: translateY(-3px);
            border-color: ${INDIGO};
            box-shadow: 0 4px 12px rgba(0,0,0,.08);
        }

        .potentia-share-card:active {
            transform: scale(.98);
        }

        .potentia-share-card.selected {
            border-color: ${INDIGO};
            background: #edf5ff;
            box-shadow: 0 0 0 2px rgba(76,151,255,.12);
        }

        .potentia-share-card img {
            width: 42px;
            height: 42px;
            object-fit: contain;
            flex-shrink: 0;
        }

        .potentia-share-card strong {
            display: block;
            margin-bottom: 4px;
        }

        .potentia-share-card small {
            display: block;
            color: #666;
            line-height: 1.4;
        }

        .potentia-share-action {
            border: 0;
            border-radius: 8px;
            padding: 10px 20px;
            font-weight: bold;
            cursor: pointer;
            transition: transform .18s ease, filter .18s ease;
        }

        .potentia-share-action:not(:disabled):hover {
            transform: translateY(-2px);
            filter: brightness(1.08);
        }

        .potentia-share-action:not(:disabled):active {
            transform: scale(.96);
        }

        .potentia-share-action:disabled {
            opacity: .45;
            cursor: not-allowed;
        }

        @media (prefers-reduced-motion: reduce) {
            .potentia-share-card,
            .potentia-share-action {
                transition: none !important;
                animation: none !important;
            }
        }
    `;

    document.head.appendChild(style);

    function closeModal() {
        if (!overlay) return;

        const currentOverlay = overlay;
        const modal = currentOverlay.firstElementChild;

        overlay = null;
        selected = null;

        if (reducedMotion.matches) {
            currentOverlay.remove();
            return;
        }

        currentOverlay.style.animation =
            'potentiaOverlayOut .18s ease both';

        if (modal) {
            modal.style.animation =
                'potentiaModalOut .18s ease both';
        }

        setTimeout(() => {
            currentOverlay.remove();
        }, 180);
    }

    function openModal() {
        if (overlay) return;

        selected = null;

        overlay = document.createElement('div');

        Object.assign(overlay.style, {
            position: 'fixed',
            inset: '0',
            zIndex: '999999',
            background: 'rgba(0,0,0,.55)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px'
        });

        if (!reducedMotion.matches) {
            overlay.style.animation =
                'potentiaOverlayIn .2s ease both';
        }

        const modal = document.createElement('div');

        Object.assign(modal.style, {
            width: 'min(500px, 100%)',
            maxHeight: '90vh',
            overflowY: 'auto',
            background: 'white',
            borderRadius: '16px',
            padding: '24px',
            boxSizing: 'border-box',
            fontFamily: 'Arial, sans-serif',
            boxShadow: '0 12px 50px rgba(0,0,0,.25)'
        });

        if (!reducedMotion.matches) {
            modal.style.animation =
                'potentiaModalIn .28s cubic-bezier(.2,.8,.2,1) both';
        }

        const header = document.createElement('div');

        header.style.cssText =
            'display:flex;align-items:center;justify-content:space-between;margin-bottom:18px;';

        const title = document.createElement('h2');
        title.textContent = 'Share your project';
        title.style.cssText =
            'margin:0;font-size:22px;color:#222;';

        const close = document.createElement('button');
        close.textContent = '×';
        close.setAttribute('aria-label', 'Close');

        close.style.cssText =
            'border:0;background:transparent;font-size:28px;cursor:pointer;color:#555;';

        close.onclick = closeModal;

        header.append(title, close);

        const description = document.createElement('p');
        description.textContent = 'Choose where you want to share:';
        description.style.cssText =
            'color:#666;margin:0 0 16px;';

        const cards = document.createElement('div');
        cards.style.cssText = 'display:grid;gap:10px;';

        const ok = document.createElement('button');
        ok.className = 'potentia-share-action';
        ok.textContent = 'OK';
        ok.disabled = true;
        ok.style.cssText = `background:${INDIGO};color:white;`;

        SHARE_OPTIONS.forEach((option, index) => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'potentia-share-card';

            if (!reducedMotion.matches) {
                card.style.animation =
                    `potentiaCardIn .3s ease ${index * 0.08}s both`;
            }

            const img = document.createElement('img');
            img.src = option.icon;
            img.alt = '';

            const text = document.createElement('div');

            const name = document.createElement('strong');
            name.textContent = option.name;

            const detail = document.createElement('small');
            detail.textContent = option.description;

            text.append(name, detail);
            card.append(img, text);

            card.onclick = () => {
                selected = selected === option ? null : option;

                cards.querySelectorAll('.potentia-share-card')
                    .forEach(item => {
                        item.classList.toggle(
                            'selected',
                            item === card && selected === option
                        );
                    });

                ok.disabled = !selected;
            };

            cards.appendChild(card);
        });

        const actions = document.createElement('div');

        actions.style.cssText =
            'display:flex;justify-content:flex-end;gap:10px;margin-top:22px;';

        const cancel = document.createElement('button');
        cancel.className = 'potentia-share-action';
        cancel.textContent = 'Cancel';
        cancel.style.cssText =
            'background:#eee;color:#333;';

        cancel.onclick = closeModal;

        ok.onclick = () => {
            if (!selected) return;

            window.open(
                selected.url,
                '_blank',
                'noopener,noreferrer'
            );

            closeModal();
        };

        actions.append(cancel, ok);
        modal.append(header, description, cards, actions);
        overlay.appendChild(modal);

        overlay.addEventListener('click', event => {
            if (event.target === overlay) closeModal();
        });

        overlay.addEventListener('keydown', event => {
            if (event.key === 'Escape') closeModal();
        });

        document.body.appendChild(overlay);
        close.focus();
    }

    function removeButton() {
        button?.remove();
        button = null;
    }

    function checkEditor() {
        const isEditor =
            location.pathname === '/editor' ||
            location.pathname === '/editor/';

        const communityEnabled =
            localStorage.getItem('potentiamod:communityEnabled') !== 'false';

        if (!isEditor || !communityEnabled) {
            removeButton();
            closeModal();
            return;
        }

        if (button?.isConnected) return;

        const target = document.querySelector(
            '.menu-bar_menu-bar-item_oLDa-:has(span.community-button_community-button_2Lo_g)'
        );

        if (!target) return;

        button = document.createElement('button');
        button.textContent = 'Share';

        Object.assign(button.style, {
            background: ORANGE,
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            padding: '7px 12px',
            marginRight: '6px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '13px',
            transition: 'transform .18s ease, filter .18s ease'
        });

        button.addEventListener('mouseenter', () => {
            button.style.filter = 'brightness(1.1)';
            button.style.transform = 'translateY(-2px)';
        });

        button.addEventListener('mouseleave', () => {
            button.style.filter = '';
            button.style.transform = '';
        });

        button.addEventListener('click', openModal);

        target.parentElement.insertBefore(button, target);
    }

    // Watch for editor changes
    observer = new MutationObserver(checkEditor);

    observer.observe(document.documentElement, {
        childList: true,
        subtree: true
    });

    // Detect navigation changes
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    history.pushState = function (...args) {
        const result = originalPushState.apply(this, args);
        checkEditor();
        return result;
    };

    history.replaceState = function (...args) {
        const result = originalReplaceState.apply(this, args);
        checkEditor();
        return result;
    };

    window.addEventListener('popstate', checkEditor);

    // Initial check
    checkEditor();

    // Cleanup function
    window.potentiaShareCleanup = () => {
        observer.disconnect();
        removeButton();
        closeModal();
        style.remove();

        history.pushState = originalPushState;
        history.replaceState = originalReplaceState;

        window.removeEventListener('popstate', checkEditor);

        delete window.__potentiaShareInstalled;
        delete window.potentiaShareCleanup;
    };
})();
