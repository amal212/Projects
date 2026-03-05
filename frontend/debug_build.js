import fs from 'fs';
import { exec } from 'child_process';

exec('npm run build', (error, stdout, stderr) => {
    const log = `STDOUT:\n${stdout}\n\nSTDERR:\n${stderr}`;
    fs.writeFileSync('build_error.log', log);
});
