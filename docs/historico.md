# Normalização dos metadados Git

Em 5 de dezembro de 2026, o proprietário autorizou normalizar a identidade registrada dos commits para **DevArthur16**. O ajuste mantém os arquivos, as mensagens, as datas e a topologia de desenvolvimento. Os commits posteriores de manutenção atualizam somente a documentação, as referências e a distribuição.

A operação reescreveu **14 de 17 identificadores**, incluindo descendentes cujo vínculo com os pais mudou. As assinaturas vinculadas aos objetos anteriores não são apresentadas como assinaturas dos objetos reescritos.

- HEAD anterior: `5753b947a2b3e48331d0a1fb9726c61f989cfbfc`.
- HEAD equivalente após a normalização: `c1afcd1895a106f156bbb5058853286a4e39bc72`.

## Correspondência de commits

| Identificador anterior | Identificador correspondente |
| --- | --- |
| `fe4be9f95a3c6f722e439a3c97e433412c2333d1` | `fe4be9f95a3c6f722e439a3c97e433412c2333d1` |
| `718d0baf1a2424c0ddd1ad77485b823c21464a56` | `718d0baf1a2424c0ddd1ad77485b823c21464a56` |
| `04b2b29c723a5a5172bb13d4364c8c2f044ebb67` | `04b2b29c723a5a5172bb13d4364c8c2f044ebb67` |
| `6e944971c713909626f29e93579b082f6b82e30e` | `12e2d2a2b05dca54d7ef396625940df449790520` |
| `701e8a5ccb5bdfc12ca6e8a0eea4519978086809` | `24970a5b14bc93f24adda3c9923352645d18de30` |
| `ef2ec8f9c08f7957c6e091068d18eb47ae2a867a` | `1cff12f767451d5331756acabd8a6828eb66afb1` |
| `4cfefb7ceba5da191d41231e8a8470833ae4c46a` | `67f49799b164a462951ce2059a429a3a2cd8a012` |
| `ed905a1079159e1aa962fb25e2d2d3ee1e6ae0e4` | `e98364eba6c78f3be51f9d48bef86ceccf0f10bf` |
| `81e1c72159675cb0d0bd300a27f0410c19c1407c` | `7a1e44b2ab3d6cb86de9b482429897f0694795eb` |
| `09ffef2041333c8bef06073a7c15314f0b75394e` | `85d7e99b464f2faa2f6c922866be5e4c7558cfe7` |
| `a41ebe4802b2d1d96670efe7c5dcee8c08e16e84` | `599ef7cce8b6a2e63a0b84f427b5f8b68b1aafc1` |
| `5b7799b850ca8ce1d06a56865ce6b821f7e0a73c` | `043f6a5a44bf1b717d251a3d681c7758e6f9cea2` |
| `79cb3002a7c342b5eda374320506a4c8b8d1b0f1` | `7953b04999d885f8e429ef0cdb6e825194cbb47a` |
| `0b0187a0b8f2f3124f0f3217363b6a0e448be6df` | `da8f8555e647b51387aab2cf2ab7a95fd520a88e` |
| `8627582c678bb41c8fa5df44edc055459f9fb24f` | `ac4d03c5a8292637af277612cf683ecc7d478784` |
| `e77df0e2259c2e14a87fdb062f9a65ea1ba352a7` | `4196209b986e61a2ba1aa7ad4fdb403c5de2cba9` |
| `5753b947a2b3e48331d0a1fb9726c61f989cfbfc` | `c1afcd1895a106f156bbb5058853286a4e39bc72` |

## Evidências e distribuição

As referências correntes do plano foram atualizadas. Os registros de testes e deploys anteriores mantêm os SHAs usados naquelas execuções; não se atribui uma execução antiga a um objeto criado depois. As 37 tarefas, seus números de issue e suas datas planejadas permanecem preservados.

O bundle de distribuição é gerado somente a partir de `refs/heads/main` e `HEAD`, apontando à mesma versão. A cópia utilizada na importação inicial foi retirada da versão corrente, evitando seu uso acidental em futuras importações. Esta revisão não altera as regras, os assets ou os controles do jogo.
