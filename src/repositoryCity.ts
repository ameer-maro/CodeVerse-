export type CityFile={path:string;size:number;sha:string;url:string;type:'file'|'dir'};
export type CityPosition={x:number;z:number;folder:string};
export function layoutCity(files:CityFile[]):Map<string,CityPosition>{
 const shown=files.filter(f=>f.type==='file').slice(0,48);
 const folders=[...new Set(shown.map(f=>f.path.includes('/')?f.path.slice(0,f.path.lastIndexOf('/')):'root'))].sort();
 const columns=Math.max(1,Math.ceil(Math.sqrt(folders.length)));
 const result=new Map<string,CityPosition>();const counts=new Map<string,number>();
 for(const file of shown){const folder=file.path.includes('/')?file.path.slice(0,file.path.lastIndexOf('/')):'root';const district=folders.indexOf(folder),slot=counts.get(folder)||0;counts.set(folder,slot+1);const row=Math.floor(district/columns),col=district%columns;result.set(file.path,{x:(col-(columns-1)/2)*3.25+(slot%4-1.5)*.59,z:(row-(Math.ceil(folders.length/columns)-1)/2)*3.25+(Math.floor(slot/4)-1)*.59,folder})}
 return result;
}
export function verifiedImports(source:string,from:string,files:CityFile[]):string[]{
 const available=new Set(files.map(f=>f.path));const parent=from.includes('/')?from.slice(0,from.lastIndexOf('/')):'';const found=new Set<string>();
 const importPattern=/(?:\bimport\s+(?:[^'";]*?\s+from\s*)?|\bexport\s+[^'";]*?\s+from\s*|\brequire\s*\(|\bimport\s*\()\s*['"](\.[^'"]+)['"]/g;
 for(const match of source.matchAll(importPattern)){const parts=(parent+'/'+match[1]).split('/');const normalized:string[]=[];for(const part of parts){if(!part||part==='.')continue;if(part==='..')normalized.pop();else normalized.push(part)}const stem=normalized.join('/');const target=[stem,`${stem}.ts`,`${stem}.tsx`,`${stem}.js`,`${stem}.jsx`,`${stem}.json`,`${stem}/index.ts`,`${stem}/index.tsx`,`${stem}/index.js`].find(p=>available.has(p));if(target)found.add(target)}return [...found]
}
