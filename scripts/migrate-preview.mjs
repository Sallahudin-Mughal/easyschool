// One-time conversion of the retained static draft into typed React source.
import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
import vm from 'node:vm';
for(const dir of ['app','components','lib','public']) mkdirSync(dir,{recursive:true});
const old=readFileSync('publicity/dist/app.js','utf8');
const modules=vm.runInNewContext(old.slice(0,old.indexOf('function card'))+';({modules,roles})');
writeFileSync('lib/catalogue.ts','export type Feature = [string, string, string, boolean?];\nexport const modules: Feature[] = '+JSON.stringify(modules.modules,null,2)+';\nexport const roles: Feature[] = '+JSON.stringify(modules.roles,null,2)+';\n');
let markup=readFileSync('publicity/dist/index.html','utf8').match(/<main[\s\S]*?<\/main>/)[0];
markup=markup.replace(/class=/g,'className=').replace(/<br>/g,'<br />').replace(/style="--h:(\d+)%"/g,'style={{height:"$1%"}}');
markup=markup.replace(/<button className="([^"]+)" data-action="([^"]+)">([\s\S]*?)<\/button>/g,(_,cls,action,label)=>`<Link className="${cls}" href="${action==='Talk to sales'?'/contact':'/register-school?plan=trial'}">${label}</Link>`);
markup=markup.replace('<div className="modules" id="module-grid"></div>','<Catalogue items={modules} id="module-grid" className="modules" />').replace('<div className="roles" id="role-grid"></div>','<Catalogue items={roles} id="role-grid" className="roles" />').replace('<div className="pricing-grid" id="pricing-grid"></div>','<Pricing />');
writeFileSync('app/page.tsx',`import Link from 'next/link';\nimport {Catalogue} from '@/components/catalogue';\nimport {Pricing} from '@/components/pricing';\nimport {modules,roles} from '@/lib/catalogue';\nexport default function Home(){return (${markup});}\n`);
let css=readFileSync('publicity/dist/styles.css','utf8').replace(/^@import[^\n]+\n/,'');
writeFileSync('app/globals.css','@import "tailwindcss";\n'+css+'\n');
copyFileSync('publicity/dist/favicon.svg','app/icon.svg');
console.log('React homepage, catalogue data, theme and icon migrated.');
