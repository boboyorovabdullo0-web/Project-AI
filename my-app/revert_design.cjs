const fs = require('fs');
const path = require('path');

const applyReversions = (filePath, isHome, isJobs, isMessages) => {
  const fullPath = path.join(__dirname, filePath);
  let content = fs.readFileSync(fullPath, 'utf8');

  // Background
  content = content.replace('bg-[#f8fafc] dark:bg-[#0f172a] bg-radial-glow', 'bg-[#f8fafc] dark:bg-[#0f172a]');
  
  // Header
  content = content.replace('h-20 glass border-b border-slate-200 dark:border-white/10 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-50 shadow-sm transition-all duration-300', 'h-20 bg-white dark:bg-[#1e293b] border-b border-slate-200 dark:border-white/10 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-50 shadow-sm');
  if (isMessages) {
    content = content.replace('h-20 glass border-b border-slate-200 dark:border-white/10 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-50 shadow-sm shrink-0 transition-all duration-300', 'h-20 bg-white dark:bg-[#1e293b] border-b border-slate-200 dark:border-white/10 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-50 shadow-sm shrink-0');
  }

  // Logo
  content = content.replace('text-xl font-black text-gradient tracking-tight cursor-pointer uppercase hover:scale-105 transition-transform', 'text-xl font-black text-[#0057b7] dark:text-blue-400 tracking-tight cursor-pointer uppercase');

  // Sidebars
  content = content.replace('w-full lg:w-[260px] flex flex-col glass-card', 'w-full lg:w-[260px] flex flex-col bg-white dark:bg-[#1e293b]');
  content = content.replace('hidden lg:flex w-[260px] flex-col glass-card', 'hidden lg:flex w-[260px] flex-col bg-white dark:bg-[#1e293b]');

  if (isHome) {
    content = content.replace(/glass-card rounded-2xl border border-slate-200 dark:border-white\/10 overflow-hidden premium-hover/g, 'bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm overflow-hidden');
    content = content.replace(/glass-card rounded-2xl border border-slate-200 dark:border-white\/10 p-5 premium-hover/g, 'bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200 dark:border-white/10 p-5 shadow-sm');
    content = content.replace(/glass-card rounded-\[1\.5rem\] border border-slate-200 dark:border-white\/10 p-5 premium-hover/g, 'bg-white dark:bg-[#1e293b] rounded-[1.5rem] border border-slate-200 dark:border-white/10 p-5 shadow-sm');
    content = content.replace(/glass-card rounded-2xl border border-slate-200 dark:border-white\/10 p-5 flex gap-4 items-start premium-hover/g, 'bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-200 dark:border-white/10 p-5 shadow-sm flex gap-4 items-start');
    content = content.replace(/glass-card rounded-\[1\.5rem\] border border-slate-200 dark:border-white\/10 overflow-hidden premium-hover/g, 'bg-white dark:bg-[#1e293b] rounded-[1.5rem] border border-slate-200 dark:border-white/10 shadow-sm overflow-hidden');
  }

  if (isJobs) {
    content = content.replace(/glass-card rounded-\[20px\] border border-slate-200 dark:border-white\/10 p-4 mb-6 premium-hover/g, 'bg-white dark:bg-[#1e293b] rounded-[20px] border border-slate-200 dark:border-white/10 shadow-sm p-4 mb-6');
    content = content.replace(/glass-card rounded-\[20px\] border border-slate-200 dark:border-white\/10 p-6 premium-hover/g, 'bg-white dark:bg-[#1e293b] rounded-[20px] border border-slate-200 dark:border-white/10 shadow-sm p-6 hover:shadow-md hover:border-[#0057b7]/30 transition-all');
  }

  if (isMessages) {
    content = content.replace(/border-r border-slate-200 dark:border-white\/10 glass-card shrink-0/g, 'border-r border-slate-200 dark:border-white/10 bg-white dark:bg-[#1e293b] shrink-0');
    content = content.replace(/border-b border-slate-200 dark:border-white\/10 glass shrink-0/g, 'border-b border-slate-200 dark:border-white/10 bg-white dark:bg-[#1e293b] shrink-0');
  }

  fs.writeFileSync(fullPath, content, 'utf8');
};

applyReversions('src/companent/Home.tsx', true, false, false);
applyReversions('src/companent/Jobs.tsx', false, true, false);
applyReversions('src/companent/Messages.tsx', false, false, true);

// Revert index.css
const cssPath = path.join(__dirname, 'src/index.css');
let cssContent = fs.readFileSync(cssPath, 'utf8');
const originalUtilities = `@layer utilities {
  .glass {
    @apply bg-white/5 backdrop-blur-xl border border-white/10 shadow-xl;
  }
  
  .light .glass {
    @apply bg-white/70 backdrop-blur-xl border border-slate-200 shadow-sm;
    @apply backdrop-blur-xl bg-white/70 border border-white/20;
  }

  .dark .glass {
    @apply bg-white/5 border-white/10;
  }

  .glass-dark {
    @apply backdrop-blur-2xl bg-black/50 border border-white/10;
  }

  .text-gradient {
    @apply bg-clip-text text-transparent bg-gradient-to-r from-primary-500 via-primary-600 to-blue-600;
  }

  .bg-radial-glow {
    background: radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
  }

  .light .bg-radial-glow {
    background: radial-gradient(circle at 50% 50%, rgba(99, 102, 241, 0.05) 0%, transparent 70%);
  }
}`;

const newUtilitiesRegex = /@layer utilities \{[\s\S]*?\n\}/;
cssContent = cssContent.replace(newUtilitiesRegex, originalUtilities);
fs.writeFileSync(cssPath, cssContent, 'utf8');

console.log('Reverted to original design!');
