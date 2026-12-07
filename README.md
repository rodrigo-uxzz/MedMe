# MedMe

Aplicativo mobile desenvolvido com React Native e Expo, com o objetivo de reunir funcionalidades de acompanhamento de hábitos e informações relacionadas à saúde em um só lugar.

## SOBRE O PROJETO

O MedMe é um aplicativo que busca facilitar o acompanhamento de informações do cotidiano relacionadas ao bem-estar e à saúde.

A aplicação possui telas para registro de glicemia, controle de consumo de água, consulta de informações nutricionais de alimentos e visualização de informações sobre vacinas.

## FUNCIONALIDADES

### 1. AUTENTICAÇÃO E CADASTRO
- Tela de login.
- Cadastro de usuários.
- Armazenamento local dos dados do usuário.
- Tela de seleção de foto por câmera ou galeria.

### 2. CONTROLE DE ÁGUA
- Acompanhamento do consumo de água.
- Objetivo diário de 2.000 ml.
- Adição de diferentes quantidades de água.
- Representação visual do consumo por meio de uma garrafa animada.
- Armazenamento local do progresso.

### 3. CONTROLE DE GLICEMIA
- Registro de valores de glicemia.
- Identificação de faixas de valores.
- Classificação visual dos registros.
- Histórico com data e horário.
- Armazenamento local dos registros.

### 4. INFORMAÇÕES NUTRICIONAIS
- Busca de alimentos.
- Consulta de informações nutricionais.
- Exibição de calorias, proteínas, carboidratos, gorduras e fibras.
- Integração com a API FoodData Central, do USDA.

### 5. INFORMAÇÕES SOBRE VACINAS
- Consulta de informações sobre vacinas.
- Organização por grupos:
  - Bebês.
  - Crianças.
  - Adolescentes.
  - Adultos.
  - Grávidas.
  - Idosos.
- Exibição dos nomes, períodos indicados e informações das vacinas.

### 6. TELA INICIAL
- Menu de navegação entre as funcionalidades.
- Organização das opções por categorias.
- Interface visual com ícones e componentes interativos.

## TECNOLOGIAS UTILIZADAS

- JavaScript
- React 19
- React Native
- Expo
- React Navigation
- AsyncStorage
- Axios
- React Native SVG
- Expo Image Picker
- Expo Notifications

## REQUISITOS PARA EXECUÇÃO

- Node.js.
- npm.
- Expo.
- Aplicativo Expo Go ou emulador Android/iOS, conforme o ambiente utilizado.

## COMO EXECUTAR O PROJETO

1. Clone o repositório:

git clone URL_DO_REPOSITORIO

2. Acesse a pasta do projeto:

cd MedMe

3. Instale as dependências:

npm install

4. Inicie o Expo:

npx expo start

5. Escolha a plataforma desejada:

- Android: pressione A no terminal.
- iOS: pressione I no terminal, em ambiente compatível.
- Web: pressione W no terminal.

Também é possível utilizar o QR Code exibido pelo Expo para abrir o aplicativo no Expo Go, quando compatível com a versão instalada.

## ESTRUTURA DO PROJETO

App.js
Arquivo principal da aplicação, responsável pela navegação entre as telas.

assets/
Armazena imagens, ícones, logotipo e recursos visuais.

src/components/
Contém componentes reutilizáveis, como botões e campos de entrada.

src/pages/
Contém as telas e funcionalidades do aplicativo.

src/pages/Cadastro/
Tela de cadastro de usuários.

src/pages/Login/
Tela de login.

src/pages/Camera/
Tela de seleção de foto de perfil.

src/pages/home/
Tela inicial do aplicativo.

src/pages/agua/
Funcionalidade de controle de consumo de água.

src/pages/glicemia/
Funcionalidade de registro e histórico de glicemia.

src/pages/frutas/
Consulta de informações nutricionais dos alimentos.

src/pages/vacinas/
Consulta de informações sobre vacinas.

## ARMAZENAMENTO DE DADOS

O projeto utiliza AsyncStorage para armazenar informações localmente no dispositivo, incluindo dados de acesso, registros de glicemia e consumo de água.

Não há, na versão atual, uma estrutura de banco de dados remoto ou sincronização entre dispositivos.

## OBSERVAÇÕES

O MedMe é um projeto de estudo e desenvolvimento.

As informações e classificações apresentadas no aplicativo não substituem avaliação, diagnóstico ou orientação de profissionais de saúde.

Algumas opções exibidas na tela inicial ainda não possuem funcionalidades implementadas.

## DESENVOLVIMENTO

Projeto desenvolvido com o objetivo de aplicar conhecimentos em desenvolvimento mobile, JavaScript, React Native, navegação entre telas, armazenamento local e integração com APIs.

## LICENÇA

Projeto desenvolvido para fins de estudo e portfólio.
