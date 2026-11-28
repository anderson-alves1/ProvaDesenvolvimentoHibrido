# Catalogo - Prova A2 de Desenvolvimento Hibrido

App Expo herdado de outra equipe. Ele lista produtos da API https://dummyjson.com/products,
mostra o detalhe de cada produto com avaliacoes salvas no Firebase (Firestore) e permite favoritar.
A equipe saiu e o app nao roda mais.

## Aluno

- Nome: Anderson Alves Pereira
- Matricula: 12501131

## Como rodar

```bash
npm install
npx expo start
```

Depois abra no navegador (tecla `w`), no emulador Android (tecla `a`) ou no Expo Go pelo QR Code.

## Questao 1 - Defeitos que impediam o app de funcionar

## Questao 1 - Defeitos que impediam o app de funcionar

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

## Questao 2 - Avaliacoes no Firebase

## Questao 2 - Avaliacoes no Firebase

- Projeto Firebase: prova-a2-dev-hibrido
- Banco utilizado: Cloud Firestore
- Colecao criada: avaliacoes
- Produto avaliado: ID 1
- Quantidade de avaliacoes cadastradas: 3
- Integracao: o aplicativo consulta as avaliacoes pelo produtoId e exibe nota e comentario na tela de detalhes.

**Teste realizado:** as tres avaliacoes apareceram corretamente na tela de detalhes do produto 1.
## Questao 3 - Seguranca do Firebase

- A configuracao do Firebase foi separada no arquivo `src/services/firebaseConfig.js`.
- O arquivo foi adicionado ao `.gitignore` para impedir seu envio ao GitHub.
- O arquivo `src/services/firebase.js` importa a configuracao separadamente e inicializa o Cloud Firestore.
- Foi utilizado `git check-ignore` para confirmar que o arquivo esta sendo ignorado.
- Foi utilizado `git ls-files` para confirmar que o arquivo nao esta sendo rastreado pelo Git.

**Resultado:** as configuracoes locais do Firebase nao foram publicadas no repositorio.
## Questao 4 - Problemas escondidos

| Arquivo | Problema | Risco | Como corrigi |
|---|---|---|---|
| | | | |
