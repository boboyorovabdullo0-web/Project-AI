const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/companent/AIChatWidget.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Move to left side
content = content.replace(/bottom-6 right-6/g, 'bottom-6 left-6');
content = content.replace(/absolute -top-12 right-0/g, 'absolute -top-12 left-0');
content = content.replace(/absolute -bottom-2 right-6/g, 'absolute -bottom-2 left-6');
content = content.replace(/absolute bottom-0 right-0/g, 'absolute bottom-0 left-0');

// 2. Change color to AII JOB blue (#0057b7)
content = content.replace(/#10a37f/g, '#0057b7');
content = content.replace(/rgba\(16,163,127/g, 'rgba(0,87,183');
content = content.replace(/hover:bg-\[\#0e8c6d\]/g, 'hover:bg-[#004494]');

// 3. Remove pulsing rings
content = content.replace(/<div className="absolute inset-0 rounded-full border-2 border-\[\#0057b7\] animate-ping opacity-30" \/>/g, '');
content = content.replace(/<div className="absolute -inset-1 rounded-full border border-\[\#0057b7\]\/50 animate-pulse opacity-20" \/>/g, '');

// If the pulsing rings are still there with the old color because of order:
content = content.replace(/<div className="absolute inset-0 rounded-full border-2 border-\[\#10a37f\] animate-ping opacity-30" \/>/g, '');
content = content.replace(/<div className="absolute -inset-1 rounded-full border border-\[\#10a37f\]\/50 animate-pulse opacity-20" \/>/g, '');

// Also remove the "Online" green pulse indicator just in case (optional, but requested "mavjak nazanad" which means "no pulse/wave")
content = content.replace(/<span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" \/>/g, '<span className="w-2 h-2 rounded-full bg-green-400" />');

fs.writeFileSync(filePath, content, 'utf8');
console.log('AI Widget updated!');
