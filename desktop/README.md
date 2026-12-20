# OmniMotion Studio 2.0 — Windows

Abra `Ominimotion-Studio-2.0.0-Windows-x64.exe` no Windows 10/11 de 64 bits. Versão portátil; não requer Node ou instalação. Sem certificado comercial de assinatura.

Editor compartilhado com o Android: interface escura com miniaturas na timeline, desenho quadro a quadro, pincel e borracha, onion skin anterior/próximo, duplicação/inserção/exclusão de quadros, camadas e keyframes, presets de movimento, três modelos de estudo e formatos 16:9, 9:16 e 1:1.

- Desenhos ficam em uma faixa sobre as camadas. Cada desenho se mantém até o próximo desenho; um quadro vazio interrompe essa exposição.
- Duplicar copia o desenho atual e insere um quadro na composição. Os keyframes seguintes avançam junto.
- Borracha apaga desenhos, preservando as camadas de texto, formas e imagens.
- Exportações: projeto `.omni`, PNG, folha de quadros PNG (até 120 quadros, miniaturas de 256 px), WebM sem áudio em tempo real. Não inclui MP4 ou edição de áudio/vídeo importado.
- No celular, Camadas e Ajustes abrem painéis; Modelos também oferece Abrir e Salvar projeto.
- Conectar IA gera uma URL privada de MCP remoto. O editor precisa ficar aberto com internet para sincronizar. Projetos grandes podem exceder o limite da nuvem de 1 MB; continuam disponíveis no aparelho para exportação.
- Atalhos PC: B pincel, E borracha, V seleção, D duplicar desenho, K keyframe, setas quadro anterior/próximo, Espaço reprodução, Ctrl+Z desfazer, Ctrl+Shift+Z refazer, Ctrl+S salvar, Ctrl+O abrir.

O editor funciona offline. A conexão com IA depende da compatibilidade da IA com MCP remoto e requer internet. As URLs privadas são revogáveis e não devem ser compartilhadas publicamente.

## Compilar

`npm ci` e `npm run dist` nesta pasta; CI Windows compila e testa o app empacotado. Android: workflow de APK copia os mesmos arquivos `studio/` e compila com Gradle.
