# Ominimotion Studio 1.1 — servidor MCP para o celular

Peça à IA no chat e receba a composição no aplicativo, sem computador ligado.

## Conectar

1. Instale o APK 1.1 e abra **Conectar IA**.
2. Toque **Ativar conexão com IA**. O projeto atual será enviado à nuvem.
3. Copie a URL privada gerada.
4. Na IA escolhida, adicione um servidor MCP remoto com essa URL completa. Se pedir autenticação, escolha **Sem autenticação adicional**: a URL já contém uma credencial exclusiva.
5. Selecione esse conector no chat e peça a animação. Volte ao app com internet; a sincronização acontece a cada 8 segundos enquanto ele está visível.

Exemplo: “Leia a cena. Crie um círculo roxo e anime ele da esquerda para a direita em 3 segundos”. A IA precisa de suporte a MCP remoto com ferramentas de escrita; plano, aplicativo e permissões podem limitar essa opção. Criar o conector não adiciona automaticamente ferramentas a esta conversa nem libera funções que o provedor não oferece.

**A URL privada concede leitura e edição do projeto.** Compartilhe apenas com a IA escolhida. **Gerar outra URL** invalida a antiga; **Revogar acesso** bloqueia a IA. Conexões diferentes são isoladas e a credencial administrativa do telefone nunca é enviada à IA.

Página do serviço: https://ominimotion-mcp.vercel.app

## O que a IA consegue fazer

`get_scene`, `get_connection_status`, `create_project`, `add_layer`, `update_layer`, `set_keyframes`, `remove_layer`.

A IA monta motion graphics 2D usando formas, desenhos vetoriais, texto e keyframes. O servidor grava a composição na nuvem; o app baixa ao abrir. Não é um gerador de vídeo fotorealista, um motor 3D, nem uma IA embutida no APK. Renderização/exportação continuam no aplicativo (PNG/WebM, sem áudio).

## Dados e limites

- Armazenamento privado Vercel Blob; somente o projeto que você conectar é enviado.
- Projetos de até 1 MB na nuvem; até 200 camadas e 18.000 quadros, conforme o formato existente. Projetos locais maiores continuam locais.
- Retenção de 30 dias após a última atualização. Salve uma cópia `.omni` dos trabalhos importantes.
- Máximo de 50 conexões nesta implantação pessoal. O plano de hospedagem pode impor cotas e pausar o serviço ao atingi-las.
- Concorrência protegida por ETag e revisão: uma edição antiga não sobrescreve silenciosamente uma revisão nova. Conflitos locais ficam no histórico e em **Restaurar cópia de conflito**.
- O telefone precisa abrir o app para mostrar a mudança. A IA pode editar a composição na nuvem enquanto ele está fechado.
- APK de desenvolvimento, Android 9+, não publicado na Play Store. Se a instalação anterior impedir a atualização por diferença de assinatura, exporte seus projetos antes de removê-la.

## Implantação e testes

O serviço está em `cloud/`, usa Node.js 22 e `@vercel/blob`, e se conecta a um Blob store **privado**. O segredo do armazenamento é fornecido somente no ambiente da Vercel. Não está no APK nem no repositório.

`POST /device`: cadastro e sincronização autenticada do aplicativo. `POST /mcp/<credencial>`: servidor Streamable HTTP; JSON-RPC, initialize, tools/list, tools/call e versões 2025. Também aceita metadados 2026-07-28. Não há OAuth neste conector; a autorização é por URL privada individual e revogável. Não envie a URL a logs, issues ou arquivos públicos.

```sh
node --test tests/*.test.mjs
cd cloud && npm ci && npm run build
```

O workflow compila o APK e testa a interface em Chrome. As fontes do editor são copiadas para os assets do APK antes de compilar. O teste `tests/cloud.test.mjs` verifica controle remoto, isolamento das credenciais, revogação, edição concorrente e limites do projeto. A criação de uma conexão e as ferramentas MCP devem ser verificadas na implantação HTTPS antes da entrega.

---

## Documentação da base 1.0 (editor e servidor local opcional)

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
