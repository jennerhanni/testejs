# TestEJS

This is a personal reference repository for setting up an EJS and TypeScript project. 

**Table of Contents**

1. [Init a Vanilla JS Project](#init-a-vanilla-js-project)
2. [Gitignore](#gitignore)
3. [TypeScript-ify the Project](#typeScript-ify-the-project)
4. [Compile TypeScript and Run with Node](#compile-typescript-and-run-with-node)
5. [Set up EJS](#set-up-ejs)
6. [Convert to a Library](#convert-to-a-library)
7. [Adding Cleanup](#adding-cleanup)

### Init a Vanilla JS Project

I use NodeJS v26.1.0 runtime environment to run my JavaScript apps on Linux Mint 22. First, I set up the project by creating a new local folder `testejs` and running `npm init`. I created a Github repo so I had the address for my init flow. I mostly code for Obsidian, which requires ESM instead of CommonJS, so I initialized as ESM with `"type": "module"`.

```
~/testejs
-------------------------------------------------------
.git/
.gitignore
LICENSE
main.js
node_modules/
package.json
package-lock.json
README.md
```

My `main.js` just has a `console.log('hello')` in it.

When I run `node index.js` from the terminal, I get the console statement logged to my terminal. 

### Gitignore

For the purposes of this repository, I'm retaining the `build` files for inspection.

```
# vscode
.vscode

# intellij
*.iml
.idea

# saves-in-progress
.~lock*

# npm
node_modules

# generated files
dist

# exclude sourcemaps
*.map

# obsidian
data.json

# mac
.DS_Store
```

### TypeScript-ify the Project

Now to set up TypeScript. First, I install the package.

```
npm i typescript --save-dev
```

Then I create a new `tsconfig.json` file with `npx tsc --init` and open the new file to set some options.

```
{
	"compilerOptions": {
		"rootDir": "./src",
		"outDir": "./dist",
		  
		// Environment Settings
		"module": "nodenext",
		"target": "esnext",
		"lib": ["esnext"],
		"types": ["node"],
		  
		// Other Outputs
		"sourceMap": true,
		"declaration": true,
		"declarationMap": true,
		  
		// Stricter Typechecking Options
		"noUncheckedIndexedAccess": true,
		"exactOptionalPropertyTypes": true,
		  
		// Style Options
		"noImplicitReturns": true,
		"noImplicitOverride": true,
		"noImplicitAny": true,
		  
		// Carry-forward Options To Evaluate
		"allowJs": true,
		"importHelpers": true,
		"strictNullChecks": true,
		  
		// Recommended Options
		"strict": true,
		"jsx": "react-jsx",
		"verbatimModuleSyntax": true,
		"isolatedModules": true,
		"noUncheckedSideEffectImports": true,
		"moduleDetection": "force",
		"skipLibCheck": true,
	},
	"include": ["src/**/*.ts", "src/**/*.tsx"],
	"exclude": ["node_modules", "dist", "build", "main.js"]
}
```

 `rootDir` 

When I run `npm run dev` or just `npx tsc` in the project root, the compiled files will be written to the `outDir` file, in this case `dist`. If I left `rootDir` as `"."`, the result would be 

```
dist/
dist/src/
dist/src/main.js
dist/src/main.js.map
dist/src/main.d.ts
dist/src/main.d.ts.map
```

Instead, setting the `"rootDir":"./src"` starts the contents of the `outDir` at `./src` instead, so I see this dist folder.

```
dist/
dist/
dist/main.js
dist/main.js.map
dist/main.d.ts
dist/main.d.ts.map
```

The final project folder structure looks like this.

```
dist/
LICENSE
node_modules/
package.json
package-lock.json
README.md
src/
tsconfig.json
```

I exclude the `dist` and `node_modules` from my git repo.

### Compile TypeScript and Run with Node

```
tsc -w -p .
```

### Set up EJS

I want to use the EJS template system to define templates that I then can either (a) render in my Obsidian plugin on an HTML leaf, or (b) write to a file. I want to render and build static sites. 

First, I install EJS. Since we're using `"noImplicitAny": true`, I also install the `@types/ejs`.

```
$ npm install ejs
npm i --save-dev @types/ejs
```

and import it in my code as an ESM.

```
import ejs from 'ejs';
  
let people = ['geddy', 'neil', 'alex'];
let html = ejs.render('<%= people.join(", "); %>', {people});
console.log(html);
```

First, I change up my `package.json` to 

```
"dev": "npx tsc && node dist/main.js"
```

and thus

```
$ npm run dev
npm notice run testejs@1.0.0 dev
npm notice run npx tsc && node dist/main.js
npm notice run testejs@1.0.0 npx
npm notice run 'tsc'
geddy, neil, alex
```

Next, I want to generate the static site files. I created a `views` folder like the one we'll eventually have in MemPal. I started with our `global` template files. I put them in a symlink, which worked great.

```
views/global/foot.ejs
views/global/head.ejs
views/global/layout.ejs
```

Now I put everything together for the template composition...

```
import ejs from 'ejs';
  
let people = ['geddy', 'neil', 'alex'];
const title = "this is a title"
let html = ejs.renderFile('views/global/layout.ejs', {people, title});
console.log(html);
```

...which goes well enough.

```
$ npm run devnpm notice run testejs@1.0.0 dev
npm notice run npx tsc && node dist/main.js
npm notice run testejs@1.0.0 npx
npm notice run 'tsc'
Promise {
  '\n' +
    '\n' +
    '<!DOCTYPE html>\n' +
    '<html>\n' +
    '  <head>\n' +
    '    <title>this is a title</title>\n' +
    '  </head>\n' +
    '  <body>\n' +
    '<h1>this is a title</h1>\n' +
    '<p>This is the page body.</p>\n' +
    '\n' +
    '\n' +
    '  </body>\n' +
    '</html>'
}
```

Now, my templates folder is `views` but I need to write out a file to an output dir.

```
import ejs from 'ejs';
import fs from 'fs';
  
const title = "this is a title"
  
let people: string[];
people = ['geddy', 'neil', 'alex'];
  
let html = await ejs.renderFile('views/global/layout.ejs', {people, title});
fs.writeFileSync("build/index.html", html, 'utf8');
```

For now, I create a generic `build` folder in my project folder. 

The output looks sane.

```
<!DOCTYPE html>
<html>
	<head>
		<title>this is a title</title>
	</head>
	<body>
		<h1>this is a title</h1>
		<p>This is the page body.</p>
		<ul>
		    <li>geddy</li>
		    <li>neil</li>
		    <li>alex</li>
		</ul>
	</body>
</html>
```

Now, I want to dynamically specify a filename.

```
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
```

### Convert to a Library

I want to move this code into the `static-sites` library and call it from `main.ts`. 

My file structure puts `libs` in a subfolder of `src`.

```

```

I added this line to explicitly include in my `tsconfig.json`,

```
"include": ["src/**/*.ts", "src/**/*.tsx", "src/libs/**/*.ts"],
```

Then my new `src/.main.ts`,

```
import { buildSite } from './libs/sites.js';
  
const slug = "jenner-hanni";
  
await buildSite(slug);
```

and in my new `src/libs/sites.ts`,

```
import ejs from 'ejs';
import fs from 'fs';
import path from 'path';
  
export const buildSite = async (slug: string) => {
const projectRoot = process.cwd();
const buildDir = path.join(projectRoot, 'build');
const templateFile = path.join(projectRoot, 'views', slug, 'main.ejs');
const outFilename = `${slug}.html`;
  
const title = "this is a title";
  
const people: string[] = ['geddy', 'neil', 'alex'];
  
const html = await ejs.renderFile(templateFile, { people, title });
  
fs.mkdirSync(buildDir, { recursive: true });
fs.writeFileSync(path.join(buildDir, outFilename), html, 'utf8');
  
return true;
};
```

Running `node run dev` compiles the TypeScript to JavaScript and runs the compiled JavaScript to build my output html file. 

```
npx tsc && node dist/main.js
```

Success!

### Adding Cleanup

I added a `clean` script to my `package.json` that removes the `dist` and `build` folders, and included it in my `dev` script.

```
  "scripts": {
    "clean": "rm -rf build dist",
    "dev": "npm run clean && npx tsc && node dist/main.js",
    "test": "test"
  }
```

The result shows that `npm run dev` loads the full string, then executes each part of it in turn.

```
$ npm run dev
npm notice run testejs@1.0.0 dev
npm notice run npm run clean && npx tsc && node dist/main.js
npm notice run testejs@1.0.0 clean
npm notice run rm -rf build dist
npm notice run testejs@1.0.0 npx
npm notice run 'tsc'
```

