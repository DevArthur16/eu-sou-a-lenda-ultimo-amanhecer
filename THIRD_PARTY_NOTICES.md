# Avisos e licenças de terceiros

Este arquivo separa as dependências de software da arte, do áudio e do código originalmente criados para Último Amanhecer. A licença MIT do projeto não substitui as licenças das dependências nem concede direitos sobre o romance de Richard Matheson.

## Excalibur 1.0.1

- Pacote: `excalibur`
- Uso: motor executado no navegador, incluindo engine, cena, ator de apresentação, canvas e ciclo de atualização.
- Projeto: <https://github.com/excaliburjs/Excalibur>
- Licença declarada pelo pacote: **BSD-2-Clause**.
- Fonte do texto abaixo: `node_modules/excalibur/LICENSE.md`, da versão 1.0.1 instalada pelo lockfile.

O aviso a seguir é reproduzido integralmente e deve acompanhar redistribuições conforme seus termos, inclusive distribuições compiladas que contenham o motor.

```text
BSD 2-Clause License

Copyright (c) 2013, Erik Onarheim
All rights reserved.

Redistribution and use in source and binary forms, with or without
modification, are permitted provided that the following conditions are met:

* Redistributions of source code must retain the above copyright notice, this
  list of conditions and the following disclaimer.

* Redistributions in binary form must reproduce the above copyright notice,
  this list of conditions and the following disclaimer in the documentation
  and/or other materials provided with the distribution.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE
DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE
FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL
DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR
SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER
CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```

## Ferramentas de desenvolvimento

As versões exatas e dependências transitivas são registradas em `package-lock.json`. A tabela abaixo identifica os pacotes diretos de desenvolvimento presentes na instalação usada para preparar esta entrega:

| Pacote | Versão instalada | Licença declarada | Uso |
| --- | --- | --- | --- |
| Vite | 7.3.8 | MIT | Servidor de desenvolvimento e build estático |
| TypeScript | 5.9.3 | Apache-2.0 | Verificação de tipos |
| tsx | 4.23.15 | MIT | Execução TypeScript dos testes |
| @types/node | 22.20.7 | MIT | Tipos de APIs do Node.js |

Essas ferramentas não são assets de ambientação do jogo. Suas licenças e avisos completos acompanham os respectivos pacotes instalados por `npm ci`. Se as ferramentas ou outras dependências forem redistribuídas separadamente, preserve também os avisos correspondentes. O pacote de entrega do projeto não precisa incluir `node_modules`.

## Obra literária

*Eu Sou a Lenda / I Am Legend*, de **Richard Matheson**, é a obra base referenciada nesta adaptação. Ela não é um componente MIT ou BSD. Seus direitos, assim como os de traduções, capas e adaptações anteriores, permanecem com os respectivos titulares.

O PDF fornecido foi usado para leitura e estudo. Não é incluído no código-fonte nem na publicação. Os textos do diário e dos epílogos são criações desta adaptação, identificadas como tais e acompanhadas de referências de inspiração em `src/game/story.ts` e `docs/adaptacao-literaria.md`.
