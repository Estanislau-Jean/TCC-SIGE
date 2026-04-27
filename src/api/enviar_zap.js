// Para rodar este teste, você precisará do Node.js instalado.
// Execute no terminal: node api/enviar_zap.js

// O WAHA geralmente roda no localhost:3000 quando subido via Docker.
const WAHA_BASE_URL = 'http://localhost:3000'; 
const SESSION_NAME = 'default'; // Nome da sessão configurada no WAHA

async function enviarConfirmacaoAgendamento(numeroDestino, nomeCliente, data, servico) {
    const mensagem = `Olá, ${nomeCliente}! 🌟\n\nSeu agendamento na *Poar Estética* está confirmado.\n\n📅 Data: ${data}\n💆‍♀️ Serviço: ${servico}\n\nEstamos te esperando!`;

    try {
        const response = await fetch(`${WAHA_BASE_URL}/api/sendText`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                session: SESSION_NAME,
                chatId: `${numeroDestino}@c.us`, // Formato exigido pelo WAHA para números brasileiros
                text: mensagem
            })
        });

        if (response.ok) {
            const data = await response.json();
            console.log('✅ Mensagem enviada com sucesso!', data);
        } else {
            console.error('❌ Erro ao enviar mensagem. Status:', response.status);
        }
    } catch (error) {
        console.error('❌ Erro de conexão com o WAHA. Verifique se o container Docker está rodando.', error);
    }
}

// Substitua pelo seu número com DDD (ex: 5531999999999) para testar
const MEU_NUMERO_TESTE = '5531999999999'; 
enviarConfirmacaoAgendamento(MEU_NUMERO_TESTE, 'Pedro', '25/04 às 14:00', 'Limpeza de Pele');