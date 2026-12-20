import {mkdir,readdir,rename} from 'node:fs/promises';
import {dirname,join} from 'node:path';
const source='.vercel/output/static';
for(const relative of await readdir(source,{recursive:true})){
  if(!relative.endsWith('.map'))continue;
  const privatePath=join('.astro/private-maps',relative);
  await mkdir(dirname(privatePath),{recursive:true});
  await rename(join(source,relative),privatePath);
}
