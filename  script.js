// Aguarda o carregamento completo do DOM
document.addEventListener("DOMContentLoaded", function () {
    
    // 1. FUNÇÃO TEMPORAL: Relógio em tempo real e status de funcionamento da loja
    function atualizarRelogioEStatus() {
        const agora = new Date();
        const opcoesData = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const dataFormatada = agora.toLocaleDateString('pt-BR', opcoesData);
        const horaFormatada = agora.toLocaleTimeString('pt-BR');

        const elRelogio = document.getElementById("relogio-sistema");
        const elStatus = document.getElementById("status-loja");

        if (elRelogio) {
            elRelogio.textContent = `${dataFormatada} - ${horaFormatada}`;
        }

        if (elStatus) {
            const horaAtual = agora.getHours();
            const diaSemana = agora.getDay(); // 0 = Domingo, 6 = Sábado

            // Loja funciona de Segunda a Sábado, das 08h às 18h
            if (diaSemana >= 1 && diaSemana <= 6 && horaAtual >= 8 && horaAtual < 18) {
                elStatus.textContent = "🟢 Estamos ABERTOS para atendimento!";
                elStatus.className = "fw-bold text-success";
            } else {
                elStatus.textContent = "🔴 Loja FECHADA no momento (Agende online 24h)";
                elStatus.className = "fw-bold text-warning";
            }
        }
    }

    // Executa imediatamente e atualiza a cada 1 segundo (1000ms)
    atualizarRelogioEStatus();
    setInterval(atualizarRelogioEStatus, 1000);

    // 2. CONFIGURAÇÃO DO CALENDÁRIO: Impede agendamento em datas passadas
    const inputData = document.getElementById("dataAgendamento");
    if (inputData) {
        const hoje = new Date().toISOString().split("T")[0];
        inputData.setAttribute("min", hoje);
    }

    // 3. MÁSCARAS DE ENTRADA (CPF e Telefone)
    const inputCpf = document.getElementById("cpfCliente");
    if (inputCpf) {
        inputCpf.addEventListener("input", function (e) {
            let valor = e.target.value.replace(/\D/g, "");
            valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
            valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
            valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
            e.target.value = valor;
        });
    }

    const inputTelefone = document.getElementById("telefoneCliente");
    if (inputTelefone) {
        inputTelefone.addEventListener("input", function (e) {
            let valor = e.target.value.replace(/\D/g, "");
            valor = valor.replace(/^(\d{2})(\d)/g, "($1) $2");
            valor = valor.replace(/(\d)(\d{4})$/, "$1-$2");
            e.target.value = valor;
        });
    }

    // 4. VALIDAÇÃO E PROCESSAMENTO DO FORMULÁRIO DE AGENDAMENTO
    const formAgendamento = document.getElementById("formAgendamento");
    const divResultado = document.getElementById("resultadoAgendamento");

    if (formAgendamento) {
        formAgendamento.addEventListener("submit", function (event) {
            event.preventDefault(); // Evita o recarregamento da página

            // Verifica a validade nativa dos campos HTML5
            if (!formAgendamento.checkValidity()) {
                event.stopPropagation();
                formAgendamento.classList.add("was-validated");
                alert("Por favor, preencha todos os campos obrigatórios corretamente.");
                return;
            }

            // Captura os valores preenchidos
            const nomeCliente = document.getElementById("nomeCliente").value;
            const enderecoCliente = document.getElementById("enderecoCliente").value;
            const nomePet = document.getElementById("nomePet").value;
            const racaPet = document.getElementById("racaPet").value;
            const servicoSelecionado = document.querySelector('input[name="servico"]:checked').value;
            const metodoSelecionado = document.querySelector('input[name="metodoEntrega"]:checked').value;
            const dataAgendamento = document.getElementById("dataAgendamento").value;
            const horaAgendamento = document.getElementById("horaAgendamento").value;

            // Formata a data de AAAA-MM-DD para DD/MM/AAAA
            const dataPartes = dataAgendamento.split("-");
            const dataBr = `${dataPartes[2]}/${dataPartes[1]}/${dataPartes[0]}`;

            // Exibe o comprovante dinâmico na tela
            divResultado.classList.remove("d-none");
            divResultado.innerHTML = `
                <h4 class="alert-heading">✅ Agendamento Confirmado com Sucesso!</h4>
                <p>Olá, <strong>${nomeCliente}</strong>! O cadastro e o agendamento do pet <strong>${nomePet}</strong> (${racaPet}) foram registrados.</p>
                <hr>
                <ul class="mb-0">
                    <li><strong>Serviço:</strong> ${servicoSelecionado}</li>
                    <li><strong>Modalidade:</strong> ${metodoSelecionado}</li>
                    <li><strong>Data e Horário:</strong> ${dataBr} às ${horaAgendamento}</li>
                    ${metodoSelecionado === "Tele-busca" ? `<li><strong>Endereço de Coleta:</strong> ${enderecoCliente}</li>` : ""}
                </ul>
            `;

            // Rola a página suavemente até a mensagem de confirmação
            divResultado.scrollIntoView({ behavior: "smooth" });
        });
    }
});