# Ominimotion Studio 1.0

Editor 2D de motion graphics para Android 9+ e computador. Interface em português. Esta é uma primeira versão funcional, não um substituto completo do Blender, Toon Boom ou After Effects.

## Recursos

- Camadas de formas, texto, desenho livre e imagens PNG/JPEG/WebP.
- Arrastar, posição, escala, rotação, opacidade, cor e tamanho.
- Keyframes, interpolação suave/linear/hold, reprodução, loop e onion skin.
- Linha do tempo por camada; bloquear, ocultar, duplicar, reordenar e excluir.
- Desfazer/refazer, salvamento local e importação/exportação de projetos `.omni`.
- PNG e vídeo WebM sem áudio em tempo real, conforme suporte do navegador/WebView.
- Composição configurável até 3840 pixels por dimensão e até 60 FPS. Não há garantia de renderização em tempo real a 4K/60 no celular.

## Android

Baixe o artefato **Ominimotion-Studio-1.0-APK** na execução mais recente do workflow **Ominimotion APK**, descompacte e instale o APK. O build é de depuração; não é publicação na Play Store. Requer Android 9 ou mais recente e WebView atualizado. A chave de depuração do CI pode mudar entre builds; se o Android recusar uma atualização, exporte seus projetos antes de remover a instalação anterior.

O APK funciona offline para edição. MCP exige internet. No botão **MCP**, informe a URL HTTPS do endpoint, escolha a versão e, se exigido, insira um Bearer token. Pressione **Conectar e listar ferramentas**, selecione uma ferramenta, consulte o esquema JSON, preencha os argumentos e execute. O token fica apenas na memória da sessão e nunca é salvo no projeto. Chamadas podem modificar dados ou consumir créditos no serviço escolhido; confira os argumentos antes de executar.

A integração implementa Streamable HTTP com JSON ou SSE na resposta, handshake e sessões nas versões de 2025 e metadados na versão 2026-07-28. Não implementa OAuth, SSE legado, sampling, elicitation, subscriptions nem retomada de SSE. Servidores que exigem exclusivamente OAuth, incluindo alguns provedores de mídia, não se conectam apenas colando a URL. Um endpoint e uma autorização válidos são necessários. A presença de MCP não inclui um modelo de IA ou créditos de geração.

No Android, a conexão usa HTTPS nativo, sem depender de CORS. No navegador, o endpoint remoto precisa aceitar CORS e expor o cabeçalho `Mcp-Session-Id` quando usar sessões.

## Computador — abrir o editor

Instale Node.js 22 ou superior. Na pasta do repositório:

```sh
node studio/server.mjs
```

Abra `http://127.0.0.1:4173`. Não há dependências npm para o editor/servidor. O projeto compartilhado fica em `ominimotion-project.omni` no diretório de execução. O processo imprime a URL MCP e um token temporário no terminal (stderr).

## Permitir que uma IA controle o editor pelo MCP

O servidor incluído expõe `get_scene`, `create_project`, `add_layer`, `set_keyframe` e `remove_layer`. Configure em um cliente MCP compatível com stdio:

```json
{
  "mcpServers": {
    "ominimotion": {
      "command": "node",
      "args": ["/CAMINHO/ABSOLUTO/Ominimotion-/studio/server.mjs", "--stdio"],
      "env": {
        "OMINI_PORT": "4173",
        "OMINI_PROJECT": "/CAMINHO/ABSOLUTO/meu-projeto.omni"
      }
    }
  }
}
```

No Windows use caminhos como `C:/Ominimotion/studio/server.mjs`. O cliente inicia o servidor: não inicie uma segunda cópia na mesma porta. Abra a URL no navegador para acompanhar a composição. Alterações são sincronizadas a cada 1,2 segundo. Conflitos detectados preservam a edição local no histórico e carregam a mudança recebida.

Exemplo de pedido para a IA: “Crie um projeto 1280×720, 150 quadros, adicione um círculo violeta e anime X de 200 a 1000 entre os quadros 0 e 120”.

Também há endpoint HTTP local em `http://127.0.0.1:4173/mcp`, protegido pelo Bearer token mostrado no terminal. Use `OMINI_TOKEN` para definir um token próprio via ambiente. O servidor escuta apenas no próprio computador. Não é acessível pelo ChatGPT remoto nem por outro celular sem implantação HTTPS separada, não fornecida aqui. No APK, MCP é cliente de servidores remotos; o controle do editor por uma IA acontece na versão de computador com o servidor incluído.

## Testes e build

```sh
node --test tests/*.test.mjs
gradle -p android assembleDebug
```

O build Android requer JDK 17, Gradle 8.9 e Android SDK 35. O workflow instala as ferramentas. Fontes em `studio/` são copiadas para os assets Android antes de compilar. O teste de interface `tests/ui.cjs` requer Playwright e Chromium; use `CHROMIUM_PATH` se necessário.

Referências de transporte: https://modelcontextprotocol.io/specification/2025-11-25/basic/transports e https://modelcontextprotocol.io/specification/2026-07-28/basic/transports/streamable-http.
