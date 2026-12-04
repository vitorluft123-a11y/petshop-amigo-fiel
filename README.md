# 🐾 Sistema Web - PetShop Amigo Fiel (Fase 2)

Projeto desenvolvido para a disciplina de Desenvolvimento Web, evoluindo o protótipo estático da Fase 1 para uma aplicação interativa, responsiva e acessível.

## 📋 Funcionalidades Implementadas

1. **Página Inicial (`index.html`)**:
   - **Carrossel Dinâmico (Bootstrap)**: Exibição rotativa dos principais diferenciais e serviços do PetShop.
   - **Relógio e Status em Tempo Real (JavaScript)**: Função temporal (`setInterval`) que exibe a data/hora atual e verifica automaticamente se a loja está aberta ou fechada.
   - **Catálogo de Serviços e Produtos**: Apresentação estruturada de Banho, Tosa e produtos em destaque.

2. **Cadastro e Agendamento (`cadastro.html`)**:
   - **Formulário Completo**: Coleta dados do tutor (Nome, CPF, Telefone, E-mail, Sexo, Endereço) e do pet (Nome, Raça, Idade, Porte e observações de alergia).
   - **Agendamento Flexível**: Permite escolher entre **Banho** ou **Tosa**, selecionar **Entrega no local** ou **Tele-busca**, e definir dia e horário via calendário HTML5 (com bloqueio de datas retroativas via JavaScript).
   - **Comprovante Dinâmico**: Ao submeter o formulário válido, um resumo completo do agendamento é gerado na tela.

3. **Acessibilidade**:
   - Todas as imagens contêm descrições detalhadas no atributo `alt` para leitores de tela.
   - Atalho de teclado (*Skip Link*) para pular direto ao conteúdo principal.
   - Tags semânticas (`<header>`, `<nav>`, `<main>`, `<section>`, `<fieldset>`) e vinculação explícita entre `<label>` e `<input>`.

## 🚀 Tecnologias Utilizadas
- HTML5 Semântico
- CSS3 e Bootstrap 5.3
- JavaScript (ES6+)