import {get,put,list,BlobPreconditionFailedError} from '@vercel/blob';
export class Conflict extends Error {}
const key=id=>'devices/'+id+'.json';
export const store={
 async read(id){const r=await get(key(id),{access:'private',useCache:false});if(!r||r.statusCode!==200)return null;return{record:JSON.parse(await new Response(r.stream).text()),etag:r.blob.etag};},
 async create(id,record){const existing=await list({prefix:'devices/',limit:50});if(existing.blobs.length>=50)throw Error('Limite de 50 conexões deste servidor.');await put(key(id),JSON.stringify(record),{access:'private',addRandomSuffix:false,contentType:'application/json',ttlDays:30});},
 async write(id,record,etag){try{await put(key(id),JSON.stringify(record),{access:'private',addRandomSuffix:false,allowOverwrite:true,ifMatch:etag,contentType:'application/json',ttlDays:30});}catch(e){if(e instanceof BlobPreconditionFailedError)throw new Conflict('Projeto mudou durante a edição. Leia novamente antes de repetir.');throw e;}}
};
