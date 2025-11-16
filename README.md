# OpenSwes
## Sistema Engenheiro de Software opensource 


1) NODE PACKAGE MANAGER (NPM)
Ferramenta para gerenciamento de pacotes e controle de versões 

1) NODE VERSION MANAGER (NVM) 
Ferramenta para gerenciando de múltiplas versões Node.js em um sistema operacional.

a)  Run the nvm installer
wget -qO- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.1/install.sh | bash

b) Update your profile configuration
export NVM_DIR="$([ -z "${XDG_CONFIG_HOME-}" ] && printf %s "${HOME}/.nvm" || printf %s "${XDG_CONFIG_HOME}/nvm")"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

c) Reload the shell configuration
source ~/.bashrc


2) COMO UTILIZAR O NVM

nvm install node
nvm version
nvm list
nvm update
nvm use v22.14.0


3) MONOREPO COM NX
Ferramenta desenvolvida pela empresa Narwhal para gerenciamento de monorepos de forma eficiente e agnóstica.


npm install

npx nx@latest init

npx nx -v

npx nx migrate latest

npx ng update @angular/cli @angular/core

npx create-nx-workspace swes
npx nx g @nx/nest:application --name=back --frontendProject=front --directory=apps/backend --projectNameAndRootFormat=as-provided
npx nx show project back

npx nx add @nx/nest

npx nx add @types/crypto-js

npx nx run back:serve
npx nx run front:serve

 npx nx run spred
