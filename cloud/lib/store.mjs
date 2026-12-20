import {get,put,list,head,BlobNotFoundError,BlobPreconditionFailedError} from '@vercel/blob';
export class Conflict extends Error {}
const key=id=>'devices/'+id+'.json';
export const store={
 async read(id){let before;try{before=await head(key(id));}catch(e){if(e instanceof BlobNotFoundError)return null;throw e;}const r=await get(key(id),{access:'private',useCache:false});if(!r||r.statusCode!==200)return null;const record=JSON.parse(await new Response(r.stream).text());const after=await head(key(id));if(before.etag!==after.etag)throw new Conflict('Projeto mudou durante a leitura. Tente novamente.');return{record,etag:after.etag};},
 async create(id,record){const existing=await list({prefix:'devices/',limit:50});if(existing.blobs.length>=50)throw Error('Limite de 50 conexões deste servidor.');await put(key(id),JSON.stringify(record),{access:'private',addRandomSuffix:false,contentType:'application/json',ttlDays:30});},
 async write(id,record,etag){try{await put(key(id),JSON.stringify(record),{access:'private',addRandomSuffix:false,allowOverwrite:true,ifMatch:etag,contentType:'application/json',ttlDays:30});}catch(e){if(e instanceof BlobPreconditionFailedError)throw new Conflict('Projeto mudou durante a edição. Leia novamente antes de repetir.');throw e;}}
};
