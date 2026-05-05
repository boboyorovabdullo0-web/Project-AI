const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'src/companent/Home.tsx');
let content = fs.readFileSync(filePath, 'utf8');

const targetStr = `          </motion.div>
        )}
      </AnimatePresence>
  );
};

export default Home;`;

const replaceStr = `          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Home;`;

if(content.includes(targetStr)) {
    content = content.replace(targetStr, replaceStr);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Fixed JSX fragment.');
} else {
    // Maybe whitespace is slightly different, let's just use regex for the end of the file
    content = content.replace(/<\/AnimatePresence>[\s\n\r]*\);[\s\n\r]*};[\s\n\r]*export default Home;/g, '</AnimatePresence>\n    </>\n  );\n};\n\nexport default Home;');
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Fixed JSX fragment using regex fallback.');
}
