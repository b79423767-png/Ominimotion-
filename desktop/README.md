# OmniMotion para Windows

O executável portátil abre o editor em uma janela própria, sem instalar Node.js, navegador ou servidor local.

- Windows 10/11 de 64 bits.
- Editor funciona offline. **Conectar IA** e ferramentas MCP exigem internet.
- Projetos podem ser salvos/abertos em `.omni`; exportação PNG e WebM usa o seletor de arquivos do Windows.
- Ctrl+S salva, Ctrl+O abre, espaço reproduz, K adiciona keyframe e F11 alterna tela cheia.
- Dados locais ficam na pasta de dados do usuário do Windows. Copie a URL privada em **Conectar IA** para cadastrar o servidor em uma IA compatível com MCP remoto.
- Compilação independente, sem certificado comercial de assinatura. O Windows pode exibir um aviso de editor desconhecido.

## Compilar

Na pasta `desktop`, execute `npm ci` e `npm run dist`. O workflow `Ominimotion Windows EXE` compila e abre a aplicação empacotada no Windows, verificando editor, PNG, suporte WebM, isolamento do processo e comunicação HTTPS com o servidor MCP. O executável final fica em `desktop/dist`.
