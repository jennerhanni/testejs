import ejs from 'ejs';
import fs from 'fs';
import path from 'path';

const buildDir = "build";
const templateFile = "views/global/layout.ejs";
const outFilename = "asdf.html";

const title = "this is a title";

let people: string[];
people = ['geddy', 'neil', 'alex'];

let html = await ejs.renderFile(templateFile, {people, title});
fs.writeFileSync(path.join(buildDir, outFilename), html, 'utf8');