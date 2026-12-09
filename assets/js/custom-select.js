const CLUB_THUMBNAILS = {
    Driver: 'assets/images/golf-club-driver.webp',
    WoodHybrid: 'assets/images/golf-club-wood.webp',
    Iron: 'assets/images/golf-club-iron.webp',
    Wedge: 'assets/images/golf-club-wedge.webp',
};

function init() {
    injectCustomStyles();
    setupClubPickers();
    setupGenericCustomSelects();
}

function injectCustomStyles() {
    const styleId = 'custom-select-styles';
    if (document.getElementById(styleId)) return;

    const css = `
        .club-select-sr {
            position: absolute !important;
            width: 1px !important;
            height: 1px !important;
            padding: 0 !important;
            margin: -1px !important;
            overflow: hidden !important;
            clip: rect(0, 0, 0, 0) !important;
            clip-path: inset(50%) !important;
            border: 0 !important;
            white-space: nowrap !important;
        }

        .club-picker {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 10px;
            width: 100%;
        }

        .club-option {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;
            min-width: 0;
            padding: 8px 8px 11px;
            border-radius: 14px;
            border: 1.5px solid #e2dcce;
            background: #faf8f3;
            color: #0e2b1e;
            font-family: inherit;
            cursor: pointer;
            touch-action: manipulation;
            transition: border-color 160ms ease, background-color 160ms ease, box-shadow 160ms ease, transform 140ms ease;
        }

        .club-option:hover {
            border-color: #b89342;
            background: #ffffff;
        }

        .club-option:focus-visible {
            outline: 2px solid #0e2b1e;
            outline-offset: 2px;
        }

        .club-option.is-selected {
            border-color: #0e2b1e;
            border-width: 2px;
            padding: 7.5px 7.5px 10.5px;
            background: #ffffff;
            box-shadow: 0 8px 22px rgba(14, 43, 30, 0.1);
        }

        .club-option.is-selected::after {
            content: "";
            position: absolute;
            top: 9px;
            right: 9px;
            width: 8px;
            height: 8px;
            border-radius: 999px;
            background: #b89342;
            box-shadow: 0 0 0 2px #ffffff;
        }

        .club-option:disabled {
            opacity: 0.55;
            cursor: not-allowed;
        }

        .club-option__thumb {
            width: 100%;
            aspect-ratio: 1 / 1;
            border-radius: 10px;
            overflow: hidden;
            background: #efeae0;
            margin-bottom: 8px;
        }

        .club-option__thumb img {
            display: block;
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .club-option__label {
            display: block;
            width: 100%;
            font-size: 0.88rem;
            font-weight: 700;
            line-height: 1.25;
            color: #0e2b1e;
            word-break: keep-all;
        }

        .club-option__sub {
            display: block;
            width: 100%;
            margin-top: 2px;
            font-size: 0.72rem;
            font-weight: 500;
            line-height: 1.2;
            color: #47574e;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        @media (max-width: 640px) {
            .club-picker {
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 10px;
            }
        }

        .custom-select-modern {
            position: relative;
            display: block !important;
            width: 100% !important;
            margin-top: 6px;
            z-index: 40;
            font-family: var(--font-family, 'Pretendard', -apple-system, BlinkMacSystemFont, system-ui, sans-serif);
        }

        .custom-select-modern__trigger {
            position: relative;
            display: flex !important;
            align-items: center;
            justify-content: space-between;
            min-height: 52px;
            padding: 0 18px;
            font-size: 1rem;
            font-weight: 500;
            color: #0e2b1e;
            background: #faf8f3;
            border: 1px solid #c2b69b;
            border-radius: 12px;
            cursor: pointer;
            transition: border-color 160ms ease, background-color 160ms ease, box-shadow 160ms ease;
            box-sizing: border-box;
            touch-action: manipulation;
        }

        .custom-select-modern__trigger:hover,
        .custom-select-modern__trigger:focus-visible {
            background: #ffffff;
            border-color: #0e2b1e;
            outline: none;
            box-shadow: 0 0 0 3px rgba(14, 43, 30, 0.12);
        }

        .custom-select-modern.open .custom-select-modern__trigger {
            border-color: #0e2b1e;
            border-bottom-left-radius: 0;
            border-bottom-right-radius: 0;
        }

        .custom-select-modern__arrow {
            position: relative;
            width: 12px;
            height: 12px;
            margin-left: 12px;
            flex-shrink: 0;
        }

        .custom-select-modern__arrow::before {
            content: "";
            position: absolute;
            top: 2px;
            left: 2px;
            width: 8px;
            height: 8px;
            border-right: 1.8px solid #47574e;
            border-bottom: 1.8px solid #47574e;
            transform: rotate(45deg);
            transition: transform 180ms ease, border-color 180ms ease;
        }

        .custom-select-modern.open .custom-select-modern__arrow::before {
            top: 5px;
            border-color: #0e2b1e;
            transform: rotate(-135deg);
        }

        .custom-options-modern {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            border: 1px solid #0e2b1e;
            border-top: 0;
            border-bottom-left-radius: 12px;
            border-bottom-right-radius: 12px;
            background: #ffffff;
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            z-index: 1000;
            transform: translateY(-6px);
            transition: opacity 150ms ease, transform 150ms ease;
            overflow-y: auto;
            max-height: 280px;
            box-shadow: 0 20px 44px rgba(14, 43, 30, 0.14);
        }

        .custom-select-modern.open .custom-options-modern {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
            transform: translateY(0);
        }

        .custom-option-modern {
            position: relative;
            display: flex;
            align-items: center;
            min-height: 46px;
            padding: 10px 42px 10px 18px;
            font-size: 0.96rem;
            color: #47574e;
            cursor: pointer;
            transition: background-color 140ms ease, color 140ms ease;
            border-bottom: 1px solid #ece6d7;
        }

        .custom-option-modern:last-child {
            border-bottom: none;
        }

        .custom-option-modern:hover,
        .custom-option-modern:focus-visible {
            color: #0e2b1e;
            background: #faf8f3;
            outline: none;
        }

        .custom-option-modern.selected {
            color: #0e2b1e;
            background: rgba(184, 147, 66, 0.14);
            font-weight: 650;
        }

        .custom-option-modern.selected::after {
            content: '';
            position: absolute;
            right: 18px;
            width: 6px;
            height: 10px;
            border: solid #0e2b1e;
            border-width: 0 2px 2px 0;
            transform: rotate(45deg);
        }
    `;

    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = css;
    document.head.appendChild(style);
}

function parseOptionText(rawText) {
    const match = String(rawText || '').match(/^(.+?)\s*\(([^)]+)\)\s*$/);
    if (!match) {
        return { main: String(rawText || '').trim(), sub: '' };
    }
    return { main: match[1].trim(), sub: match[2].trim() };
}

function setupClubPickers() {
    const select = document.getElementById('danceGenre');
    if (!select) return;
    if (select.nextElementSibling && select.nextElementSibling.classList.contains('club-picker')) return;

    const groupLabel = select.id ? document.querySelector(`label[for="${select.id}"]`) : null;
    if (groupLabel && !groupLabel.id) {
        groupLabel.id = `${select.id}Label`;
    }

    select.classList.add('club-select-sr');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');

    const picker = document.createElement('div');
    picker.className = 'club-picker';
    picker.setAttribute('role', 'radiogroup');
    if (groupLabel) {
        picker.setAttribute('aria-labelledby', groupLabel.id);
    }

    const buttons = [];

    const selectClub = (index, moveFocus = false) => {
        if (select.disabled) return;
        const targetBtn = buttons[index];
        if (!targetBtn) return;

        const val = targetBtn.dataset.value;
        const changed = select.value !== val;
        select.value = val;

        buttons.forEach((btn, idx) => {
            const active = idx === index;
            btn.classList.toggle('is-selected', active);
            btn.setAttribute('aria-checked', active ? 'true' : 'false');
            btn.tabIndex = active ? 0 : -1;
        });

        if (moveFocus) {
            targetBtn.focus();
        }
        if (changed) {
            select.dispatchEvent(new Event('change', { bubbles: true }));
        }
    };

    Array.from(select.options).forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'club-option';
        btn.dataset.value = opt.value;
        btn.setAttribute('role', 'radio');

        const isSelected = opt.value === select.value || (idx === 0 && !select.value);
        btn.classList.toggle('is-selected', isSelected);
        btn.setAttribute('aria-checked', isSelected ? 'true' : 'false');
        btn.tabIndex = isSelected ? 0 : -1;

        const thumbSrc = CLUB_THUMBNAILS[opt.value] || CLUB_THUMBNAILS.Driver;
        const thumbWrap = document.createElement('span');
        thumbWrap.className = 'club-option__thumb';
        thumbWrap.setAttribute('aria-hidden', 'true');

        const img = document.createElement('img');
        img.src = thumbSrc;
        img.alt = '';
        img.decoding = 'async';
        thumbWrap.appendChild(img);

        const parsed = parseOptionText(opt.textContent);
        const labelEl = document.createElement('span');
        labelEl.className = 'club-option__label';
        labelEl.textContent = parsed.main;

        btn.appendChild(thumbWrap);
        btn.appendChild(labelEl);

        if (parsed.sub) {
            const subEl = document.createElement('span');
            subEl.className = 'club-option__sub';
            subEl.textContent = parsed.sub;
            btn.appendChild(subEl);
        }

        btn.addEventListener('click', () => selectClub(idx, false));
        btn.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                e.preventDefault();
                selectClub((idx + 1) % buttons.length, true);
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                e.preventDefault();
                selectClub((idx - 1 + buttons.length) % buttons.length, true);
            } else if (e.key === 'Home') {
                e.preventDefault();
                selectClub(0, true);
            } else if (e.key === 'End') {
                e.preventDefault();
                selectClub(buttons.length - 1, true);
            } else if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                selectClub(idx, false);
            }
        });

        buttons.push(btn);
        picker.appendChild(btn);
    });

    if (groupLabel) {
        groupLabel.addEventListener('click', (e) => {
            e.preventDefault();
            const currentIdx = buttons.findIndex((b) => b.getAttribute('aria-checked') === 'true');
            const focusIdx = currentIdx >= 0 ? currentIdx : 0;
            if (buttons[focusIdx]) buttons[focusIdx].focus();
        });
    }

    const syncDisabled = () => {
        buttons.forEach((btn) => {
            btn.disabled = !!select.disabled;
        });
    };
    const observer = new MutationObserver(syncDisabled);
    observer.observe(select, { attributes: true, attributeFilter: ['disabled'] });
    syncDisabled();

    select.addEventListener('change', () => {
        const idx = buttons.findIndex((b) => b.dataset.value === select.value);
        if (idx >= 0) {
            buttons.forEach((btn, i) => {
                const active = i === idx;
                btn.classList.toggle('is-selected', active);
                btn.setAttribute('aria-checked', active ? 'true' : 'false');
                btn.tabIndex = active ? 0 : -1;
            });
        }
    });

    select.parentNode.insertBefore(picker, select.nextSibling);
}

function setupGenericCustomSelects() {
    const selects = document.querySelectorAll('.options-grid select:not(#danceGenre)');

    selects.forEach((select) => {
        if (select.nextElementSibling && select.nextElementSibling.classList.contains('custom-select-modern')) {
            return;
        }

        const labelEl = select.id ? document.querySelector(`label[for="${select.id}"]`) : null;
        if (labelEl && !labelEl.id) {
            labelEl.id = `${select.id}Label`;
        }

        select.style.display = 'none';

        const wrapper = document.createElement('div');
        wrapper.className = 'custom-select-modern';

        const trigger = document.createElement('button');
        trigger.type = 'button';
        trigger.className = 'custom-select-modern__trigger';
        trigger.setAttribute('aria-haspopup', 'listbox');
        trigger.setAttribute('aria-expanded', 'false');
        if (labelEl) {
            trigger.setAttribute('aria-labelledby', `${labelEl.id} ${select.id}TriggerText`);
        }

        const selectedText = document.createElement('span');
        selectedText.id = select.id ? `${select.id}TriggerText` : '';
        selectedText.textContent = select.options[select.selectedIndex] ? select.options[select.selectedIndex].text : '';

        const arrow = document.createElement('div');
        arrow.className = 'custom-select-modern__arrow';

        trigger.appendChild(selectedText);
        trigger.appendChild(arrow);
        wrapper.appendChild(trigger);

        const optionsList = document.createElement('div');
        optionsList.className = 'custom-options-modern';
        optionsList.setAttribute('role', 'listbox');

        Array.from(select.options).forEach((option) => {
            const optionEl = document.createElement('div');
            optionEl.className = 'custom-option-modern';
            optionEl.textContent = option.text;
            optionEl.dataset.value = option.value;
            optionEl.setAttribute('role', 'option');
            optionEl.tabIndex = 0;

            if (option.selected) {
                optionEl.classList.add('selected');
                optionEl.setAttribute('aria-selected', 'true');
            } else {
                optionEl.setAttribute('aria-selected', 'false');
            }

            const chooseOption = () => {
                select.value = option.value;
                select.dispatchEvent(new Event('change', { bubbles: true }));
                selectedText.textContent = option.text;
                optionsList.querySelectorAll('.custom-option-modern').forEach((el) => {
                    el.classList.remove('selected');
                    el.setAttribute('aria-selected', 'false');
                });
                optionEl.classList.add('selected');
                optionEl.setAttribute('aria-selected', 'true');
                wrapper.classList.remove('open');
                trigger.setAttribute('aria-expanded', 'false');
                trigger.focus();
            };

            optionEl.addEventListener('click', (e) => {
                e.stopPropagation();
                chooseOption();
            });

            optionEl.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    chooseOption();
                } else if (e.key === 'Escape') {
                    e.preventDefault();
                    wrapper.classList.remove('open');
                    trigger.setAttribute('aria-expanded', 'false');
                    trigger.focus();
                } else if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    const next = optionEl.nextElementSibling || optionsList.firstElementChild;
                    if (next) next.focus();
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prev = optionEl.previousElementSibling || optionsList.lastElementChild;
                    if (prev) prev.focus();
                }
            });

            optionsList.appendChild(optionEl);
        });

        wrapper.appendChild(optionsList);
        select.parentNode.insertBefore(wrapper, select.nextSibling);

        if (labelEl) {
            labelEl.addEventListener('click', (e) => {
                e.preventDefault();
                trigger.focus();
            });
        }

        const openDropdown = () => {
            document.querySelectorAll('.custom-select-modern').forEach((other) => {
                if (other !== wrapper) {
                    other.classList.remove('open');
                    const otherTrigger = other.querySelector('.custom-select-modern__trigger');
                    if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
                }
            });
            wrapper.classList.add('open');
            trigger.setAttribute('aria-expanded', 'true');
            void optionsList.offsetHeight;
            const current = optionsList.querySelector('.custom-option-modern.selected') || optionsList.firstElementChild;
            if (current) current.focus();
        };

        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            if (wrapper.classList.contains('open')) {
                wrapper.classList.remove('open');
                trigger.setAttribute('aria-expanded', 'false');
            } else {
                openDropdown();
            }
        });

        trigger.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                e.stopPropagation();
                openDropdown();
            } else if (e.key === 'Escape') {
                wrapper.classList.remove('open');
                trigger.setAttribute('aria-expanded', 'false');
            }
        });
    });

    document.addEventListener('click', () => {
        document.querySelectorAll('.custom-select-modern').forEach((wrapper) => {
            wrapper.classList.remove('open');
            const trigger = wrapper.querySelector('.custom-select-modern__trigger');
            if (trigger) trigger.setAttribute('aria-expanded', 'false');
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
