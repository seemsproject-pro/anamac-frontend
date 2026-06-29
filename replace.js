const fs = require('fs');
const files = ['admin.html', 'checkout.html', 'history.html', 'js/app.js', 'js/auth.js'];

files.forEach(f => {
    let p = 'F:/KULIAH/VISUAL S-4/' + f;
    let c = fs.readFileSync(p, 'utf8');
    c = c.replace(/const BASE_URL = window\.location\.hostname === 'localhost' \|\| window\.location\.hostname === '127\.0\.0\.1'[\s\S]*?\? 'http:\/\/localhost:3000\/api'[\s\S]*?: 'https:\/\/api-production-2634\.up\.railway\.app\/api';/g, "const BASE_URL = 'https://api-production-2634.up.railway.app/api';");
    fs.writeFileSync(p, c);
    console.log('Updated ' + f);
});
