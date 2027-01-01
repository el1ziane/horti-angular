<p align="center"><img src="src/assets/logo.svg" alt="Logo do HortiControle" width="260"></p>

<h1 align="center">🥬 HortiControle: telas</h1>

<p align="center">Interface web do sistema de gestão para uma empresa de hortifrúti.</p>

<p align="center">
  <img alt="Angular 18" src="https://img.shields.io/badge/Angular-18-DD0031">
  <img alt="TypeScript 5.4" src="https://img.shields.io/badge/TypeScript-5.4-3178C6">
  <img alt="Angular Material" src="https://img.shields.io/badge/Angular%20Material-18-757575">
</p>

## 📖 Sobre o projeto

O HortiControle substitui controles manuais de uma empresa de hortifrúti por um sistema web: da compra de insumos à produção de bandejas, às vendas e ao faturamento do mês.

Ele foi o meu estágio obrigatório em Engenharia de Software na UniFil, em 2024. Este repositório tem as telas. A API fica no [horti-spring](https://github.com/el1ziane/horti-spring), e eu conto mais sobre o projeto [no meu blog](https://el1ziane.github.io/blog/hortiControle).

## 🖥️ Telas

| Tela | O que dá para fazer |
| --- | --- |
| 🔐 Login | Entrar no sistema e recuperar a senha por e-mail |
| 🏠 Início | Ver o resumo do negócio em números e gráficos |
| 👤 Minha conta | Editar os dados e trocar a senha |
| 🧮 Estimativa | Calcular quantas bandejas dá para produzir e consultar o histórico |
| 🏭 Produção | Registrar o que foi produzido, com reflexo no estoque |
| 📦 Estoque | Acompanhar quantidades e valores |
| 🥕 Produtos | Cadastrar, buscar, editar e excluir produtos |
| 🤝 Fornecedores | Manter os contatos e o CNPJ dos fornecedores |
| 💰 Vendas | Registrar vendas e o status de pagamento |
| 🛒 Compras | Controlar compras e despesas |
| 📈 Faturamento | Ver o resultado de cada mês |

## 🛠️ Tecnologias

| Tecnologia | Para que serve aqui |
| --- | --- |
| Angular 18 e TypeScript | Base das telas |
| Angular Material | Botões, tabelas e formulários prontos |
| Highcharts | Gráficos da tela de início |
| ngx-mask | Formato de campos como CNPJ e telefone |
| ngx-print | Impressão das listas |

## 🚀 Como rodar

Você precisa do **Node.js 20 ou 22**.

**1. Inicie a API.** As telas buscam os dados em `http://localhost:8080`, então siga antes o passo a passo do [horti-spring](https://github.com/el1ziane/horti-spring).

**2. Baixe o código e instale as dependências**

```bash
git clone https://github.com/el1ziane/horti-angular.git
cd horti-angular
npm ci --legacy-peer-deps
```

O `--legacy-peer-deps` é necessário porque algumas bibliotecas do projeto pedem versões diferentes umas das outras. Sem ele, a instalação para com erro.

**3. Abra o sistema**

```bash
npm start
```

Acesse `http://localhost:4200` e entre com o usuário que você configurou na API.

## 📁 Organização do código

```text
src/app
├── core       # menu lateral e barra do topo
├── features   # uma pasta para cada tela
├── guards     # carregam os dados antes de abrir um formulário
├── model      # formato dos dados
├── services   # chamadas para a API
└── shared     # partes usadas em várias telas
```

## 🗺️ Próximos passos

- [ ] Reduzir o tamanho do pacote final: hoje o `npm run build` passa do limite configurado e falha
- [ ] Resolver os conflitos de versão e dispensar o `--legacy-peer-deps`

## 👩‍💻 Autora

Feito por **Eliziane** · [GitHub](https://github.com/el1ziane) · [Blog](https://el1ziane.github.io/blog/)
