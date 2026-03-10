const fs = require('fs');
const path = require('path');

const oldName = 'ВИН Автозапчасти';
const newName = 'ВИН Автозапчасти';
const oldNameIP = 'ИП ВИН Автозапчасти';
const newNameIP = 'ИП ВИН Автозапчасти';

function replaceInFile(filePath) {
    try {
        let content = fs.readFileSync(filePath, 'utf8');
        let originalLength = content.length;

        let hasOld = content.includes(oldName);
        let hasOldIP = content.includes(oldNameIP);

        if (hasOld) {
            content = content.split(oldName).join(newName);
        }
        if (hasOldIP) {
            content = content.split(oldNameIP).join(newNameIP);
        }

        if (content.length !== originalLength) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log(`Updated: ${filePath}`);
        } else {
            console.log(`No changes: ${filePath}`);
        }
    } catch (err) {
        console.error(`Error in ${filePath}: ${err.message}`);
    }
}

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const filePath = path.join(dir, file);
        try {
            const stat = fs.statSync(filePath);
            if (stat.isDirectory() && file !== 'node_modules') {
                walkDir(filePath);
            } else if (stat.isFile()) {
                const ext = path.extname(file);
                if (['.html', '.js', '.css', '.json', '.txt', '.htaccess'].includes(ext) || file === '.htaccess') {
                    replaceInFile(filePath);
                }
            }
        } catch (e) {
            // Ignore errors
        }
    });
}

walkDir('.');
console.log('Done!');
