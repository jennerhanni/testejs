import ejs from 'ejs';
import fs from 'fs';
import path from 'path';

export const buildSite = async (slug: string) => {
  const projectRoot = process.cwd();
  const buildDir = path.join(projectRoot, 'build');
  const templateFile = path.join(projectRoot, 'views', slug, 'layout.ejs');
  const outFilename = `${slug}.html`;

  const title = "this is a title";

  const people: string[] = ['geddy', 'neil', 'alex'];

  const html = await ejs.renderFile(templateFile, { people, title });

  fs.mkdirSync(buildDir, { recursive: true });
  fs.writeFileSync(path.join(buildDir, outFilename), html, 'utf8');

  return true;
};
