@import "tailwindcss";

@theme {
  --color-primary: #7c3aed;
  --color-primary-dark: #5b21b6;
  --color-bg-dark: #09090b;
  --color-card-dark: #18181b;
  --color-border-dark: #27272a;
}

body {
  @apply bg-bg-dark text-slate-200 font-sans;
}

.glass-card {
  @apply bg-card-dark border border-border-dark rounded-xl overflow-hidden;
}

.btn-primary {
  @apply bg-primary hover:bg-primary-dark text-white px-4 py-2 rounded-lg transition-colors font-medium flex items-center gap-2;
}

.input-field {
  @apply bg-card-dark border border-border-dark rounded-lg px-4 py-2 focus:outline-none focus:border-primary transition-colors;
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}
::-webkit-scrollbar-track {
  @apply bg-bg-dark;
}
::-webkit-scrollbar-thumb {
  @apply bg-border-dark rounded-full hover:bg-primary/50;
}
