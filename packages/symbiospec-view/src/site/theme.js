// @ts-check

///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////
//	Theme — applies and remembers the selected Bootstrap color mode
///////////////////////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////////////////////////

const THEME_STORAGE_KEY = 'symbiospec-view-theme';

/** Controls the page theme and the navigation bar menu. */
class Theme {
	static start() {
		const mode = Theme._read();
		Theme._apply(mode);
		document.addEventListener('DOMContentLoaded', () => {
			const picker = document.querySelector('#theme-picker');
			if (picker === null) {
				return;
			}

			Theme._select(picker, mode);
			for (const choice of picker.querySelectorAll('button[data-color-mode]')) {
				choice.addEventListener('click', () => {
					const selectedMode = choice.getAttribute('data-color-mode');
					if (selectedMode === null) {
						return;
					}

					Theme._apply(selectedMode);
					Theme._select(picker, selectedMode);
					try {
						localStorage.setItem(THEME_STORAGE_KEY, selectedMode);
					} catch {
						// The theme still works when browser storage is disabled.
					}
				});
			}
		});
	}

	static _read() {
		try {
			const mode = localStorage.getItem(THEME_STORAGE_KEY);
			if (mode === 'light' || mode === 'dark') {
				return mode;
			}
		} catch {
			// Follow the system theme when storage is disabled.
		}
		return 'system';
	}

	/**
	 * @param {string} mode Selected color mode.
	 * @returns {void}
	 */
	static _apply(mode) {
		if (mode === 'system') {
			document.documentElement.removeAttribute('data-bs-theme');
		} else {
			document.documentElement.setAttribute('data-bs-theme', mode);
		}
	}

	/**
	 * @param {Element} picker Theme picker and its choices.
	 * @param {string} mode Selected color mode.
	 * @returns {void}
	 */
	static _select(picker, mode) {
		for (const choice of picker.querySelectorAll('button[data-color-mode]')) {
			const isSelected = choice.getAttribute('data-color-mode') === mode;
			choice.setAttribute('aria-pressed', String(isSelected));
			choice.classList.toggle('selected', isSelected);
			choice.querySelector('[data-theme-check]')?.toggleAttribute('hidden', isSelected === false);

			const href = choice.querySelector('use')?.getAttribute('href');
			if (isSelected && href !== undefined && href !== null) {
				picker.querySelector('[data-theme-icon]')?.setAttribute('href', href);
			}
		}
	}
}

Theme.start();
