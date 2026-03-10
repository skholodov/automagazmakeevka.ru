const fs = require('fs');

const files = [
    'admin.html', 'server.js', 'robots.txt', 'package.json',
    '404.html', '.htaccess', 'privacy.html', 'user-agreement.html',
    'assets/js/app.js', 'assets/js/admin.js', 'assets/css/admin.css'
];

files.forEach(f => {
    try {
        let c = fs.readFileSync(f, 'utf8');
        let changed = false;
        if (c.includes('ВИН Автозапчатси')) {
            c = c.split('ВИН Автозапчатси').join('ВИН Автозапчасти');
            changed = true;
        }
        if (c.includes('ИП ВИН Автозапчасти')) {
            c = c.split('ИП ВИН Автозапчасти').join('ИП ВИН Автозапчасти');
            changed = true;
        }
        if (changed) {
            fs.writeFileSync(f, c);
            console.log('Fixed: ' + f);
        }
    } catch (e) {
        console.log('Error: ' + f + ' - ' + e.message);
    }
});
console.log('Done!');
