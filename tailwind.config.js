/** @type {import('tailwindcss').Config} */
export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			colors: {
				// Dark theme colors
				'bg-primary': '#0a0a0f',
				'bg-secondary': '#12121a',
				'bg-card': '#1a1a24',
				'bg-elevated': '#242430',
				// Accent colors for modules
				'accent-intro': '#6366f1',
				'accent-transforms': '#8b5cf6',
				'accent-fk': '#ec4899',
				'accent-dh': '#f43f5e',
				'accent-ik': '#f97316',
				'accent-jacobian': '#eab308',
				'accent-dynamics': '#84cc16',
				'accent-trajectory': '#22c55e',
				'accent-sensors': '#14b8a6',
				'accent-actuators': '#06b6d4',
				'accent-control': '#3b82f6',
			},
			fontFamily: {
				sans: ['Inter', 'system-ui', 'sans-serif'],
				mono: ['JetBrains Mono', 'monospace'],
			},
			animation: {
				'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
				'slide-down': 'slideDown 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
				'fade-in': 'fadeIn 0.3s ease-out',
				'scale-in': 'scaleIn 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
				'confetti': 'confetti 1s ease-out forwards',
				'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
			},
			keyframes: {
				slideUp: {
					'0%': { transform: 'translateY(100%)', opacity: '0' },
					'100%': { transform: 'translateY(0)', opacity: '1' },
				},
				slideDown: {
					'0%': { transform: 'translateY(-100%)', opacity: '0' },
					'100%': { transform: 'translateY(0)', opacity: '1' },
				},
				fadeIn: {
					'0%': { opacity: '0' },
					'100%': { opacity: '1' },
				},
				scaleIn: {
					'0%': { transform: 'scale(0.8)', opacity: '0' },
					'100%': { transform: 'scale(1)', opacity: '1' },
				},
				confetti: {
					'0%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
					'100%': { transform: 'translateY(100vh) rotate(720deg)', opacity: '0' },
				},
				pulseGlow: {
					'0%, 100%': { boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)' },
					'50%': { boxShadow: '0 0 40px rgba(99, 102, 241, 0.6)' },
				},
			},
		},
	},
	plugins: [],
};
