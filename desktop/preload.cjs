const {contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('Desktop',Object.freeze({
 request:(url,headers,body)=>ipcRenderer.invoke('omini:request',url,headers,body),
 save:(name,mime,bytes)=>ipcRenderer.invoke('omini:save',name,mime,bytes),
 copy:text=>ipcRenderer.invoke('omini:copy',text),
 platform:'windows'
}));
