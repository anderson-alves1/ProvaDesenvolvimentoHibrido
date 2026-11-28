
# Catálogo - Prova A2 de Desenvolvimento Híbrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products, mostra o detalhe de cada produto com avaliações salvas no Firebase (Firestore) e permite favoritar.

## Aluno

- Nome: Anderson Alves Pereira
- Matrícula: 12501131

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questão 1 - Defeitos que impediam o app de funcionar

| Arquivo | O que estava errado | Como corrigi |
|---|---|---|
| App.js | Importava ProdutoScreen, arquivo inexistente. Também não utilizava o FavoritosProvider. | Corrigi a importação para DetalheScreen e envolvi a navegação com FavoritosProvider. |
| src/screens/ListaScreen.js | Enviava o parâmetro id ao abrir os detalhes, mas a tela esperava produtoId. | Corrigi a navegação para enviar produtoId. |
| src/screens/DetalheScreen.js | O setInterval não era encerrado ao sair da tela, podendo causar atualizações desnecessárias. | Armazenei o intervalo e utilizei clearInterval na função de limpeza do useEffect. |

**Testes realizados:**
- Catálogo carregando os produtos corretamente.
- Abertura da tela de detalhes.
- Favoritos funcionando.
- Favoritos permanecendo salvos após fechar e reabrir o aplicativo.
- Navegação entre diferentes produtos sem erros.

## Questão 2 - Avaliações no Firebase

- Projeto Firebase: prova-a2-dev-hibrido
- Banco utilizado: Cloud Firestore
- Coleção criada: avaliacoes
- Produto avaliado: ID 1
- Quantidade de avaliações cadastradas: 3
- Integração: o aplicativo consulta as avaliações pelo produtoId e exibe nota e comentário na tela de detalhes.

**Teste realizado:** as três avaliações apareceram corretamente na tela de detalhes do produto 1.

## Questão 3 - Segurança do Firebase

- A configuração do Firebase foi separada no arquivo `src/services/firebaseConfig.js`.
- O arquivo foi adicionado ao `.gitignore` para impedir seu envio ao GitHub.
- O arquivo `src/services/firebase.js` importa a configuração separadamente e inicializa o Cloud Firestore.
- Foi utilizado `git check-ignore` para confirmar que o arquivo está sendo ignorado.
- Foi utilizado `git ls-files` para confirmar que o arquivo não está sendo rastreado pelo Git.

**Resultado:** as configurações locais do Firebase não foram publicadas no repositório.

## Questão 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| `src/services/sessao.js` e `App.js` | O aplicativo gerava um token fictício contendo e-mail e horário e o armazenava no AsyncStorage. No navegador, esse dado ficava no Local Storage. | Exposição de informações no armazenamento do navegador e falsa impressão de que existia uma autenticação segura. | Removi a geração e o armazenamento do token fictício e retirei a chamada automática de entrar() do App.js, pois o aplicativo não possui autenticação real. |
| `src/screens/DetalheScreen.js` | O temporizador criado com setInterval precisava ser encerrado ao sair da tela. | Temporizadores antigos poderiam continuar executando e gerar requisições desnecessárias à API. | Mantive o identificador do intervalo e adicionei return () => clearInterval(intervalo) no useEffect, encerrando o temporizador ao desmontar a tela. |

**Testes realizados:**
- Excluí o token antigo do Local Storage e atualizei o aplicativo. A chave token não foi criada novamente.
- Abri os detalhes do produto várias vezes e observei as requisições na aba Network.
- Após retornar à lista e aguardar, não foram observadas novas atualizações periódicas causadas pelo temporizador da tela.

**Resultado:** os dois problemas foram corrigidos e testados no navegador.
## Questão 5 - Tratamento de carregamento e erro

- Arquivo alterado: `src/screens/ListaScreen.js`.
- Foi criado um estado de carregamento para informar ao usuário quando os produtos estão sendo buscados na API.
- Durante o carregamento, o aplicativo exibe a mensagem **Carregando...**.
- Foi implementado tratamento de erros com `try/catch`, exibindo uma mensagem quando não é possível carregar os produtos.
- O bloco `finally` garante que o estado de carregamento seja encerrado após a tentativa de busca.

**Testes realizados:**
- Com a conexão disponível, os produtos foram carregados normalmente.
- Bloqueei temporariamente as requisições para `dummyjson.com` pelo DevTools e atualizei o aplicativo.
- A mensagem "Não foi possível carregar os produtos. Verifique sua conexão com a internet." apareceu corretamente.
- Desativei o bloqueio e atualizei novamente. Os produtos voltaram a aparecer.

**Resultado:** o carregamento e o tratamento de falhas de conexão foram implementados e testados.
