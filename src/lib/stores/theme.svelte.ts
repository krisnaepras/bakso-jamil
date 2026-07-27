export function createThemeStore() {
	let theme = $state<'light' | 'dark'>('light');

	function init() {
		const saved = localStorage.getItem('theme');
		if (saved === 'dark' || saved === 'light') {
			theme = saved;
			document.documentElement.setAttribute('data-theme', saved);
		} else {
			theme = 'light';
			document.documentElement.setAttribute('data-theme', 'light');
		}
	}

	function toggle() {
		const current = document.documentElement.getAttribute('data-theme');
		const next = current === 'dark' ? 'light' : 'dark';
		document.documentElement.setAttribute('data-theme', next);
		localStorage.setItem('theme', next);
		theme = next;
	}

	return {
		get theme() { return theme; },
		init,
		toggle
	};
}
