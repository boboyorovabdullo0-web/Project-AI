const fs = require('fs');
const path = require('path');

const dir = 'c:/Users/HP/Desktop/Aii-Job-Main/my-app/src/companent';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx')).map(f => path.join(dir, f));
const ignore = ['ThemeLangToggle.tsx', 'presentation.tsx', 'RegisterWexie.tsx', 'LoginWexie.tsx', 'AIChatWidget.tsx', 'Location.tsx', 'Cart.tsx', 'Wishlist.tsx', 'ProfileIcon.tsx'];

files.forEach(file => {
    const filename = path.basename(file);
    if (ignore.includes(filename)) return;

    let content = fs.readFileSync(file, 'utf-8');
    if (content.includes('ThemeLangToggle')) return;

    const lines = content.split('\n');
    let lastImportIdx = -1;
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].trim().startsWith('import ')) {
            lastImportIdx = i;
        }
    }

    if (lastImportIdx !== -1) {
        lines.splice(lastImportIdx + 1, 0, "import ThemeLangToggle from './ThemeLangToggle';");
        content = lines.join('\n');
    }

    const target1 = `          <div className="relative">
            <button 
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}`;
    const rep1 = `          <ThemeLangToggle />
          <div className="relative">
            <button 
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}`;

    if (content.includes(target1)) {
        content = content.replace(target1, rep1);
        fs.writeFileSync(file, content, 'utf-8');
        console.log('Updated ' + filename);
    } else {
        const target2 = `          <div className="relative">
             <button 
               onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}`;
        const rep2 = `          <ThemeLangToggle />
          <div className="relative">
             <button 
               onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}`;
        if (content.includes(target2)) {
            content = content.replace(target2, rep2);
            fs.writeFileSync(file, content, 'utf-8');
            console.log('Updated ' + filename);
        } else {
            console.log('Target not found in ' + filename);
        }
    }
});
