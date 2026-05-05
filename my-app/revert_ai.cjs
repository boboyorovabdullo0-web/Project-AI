const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/companent/AIChatWidget.tsx');
let content = fs.readFileSync(filePath, 'utf8');

// 1. Revert to right side
content = content.replace(/bottom-6 left-6/g, 'bottom-6 right-6');
content = content.replace(/absolute -top-12 left-0/g, 'absolute -top-12 right-0');
content = content.replace(/absolute -bottom-2 left-6/g, 'absolute -bottom-2 right-6');
content = content.replace(/absolute bottom-0 left-0/g, 'absolute bottom-0 right-0');

// 2. Revert color to green (#10a37f)
content = content.replace(/#0057b7/g, '#10a37f');
content = content.replace(/rgba\(0,87,183/g, 'rgba(16,163,127');
content = content.replace(/hover:bg-\[\#004494\]/g, 'hover:bg-[#0e8c6d]');

fs.writeFileSync(filePath, content, 'utf8');
console.log('AI Widget reverted to green and right side!');
