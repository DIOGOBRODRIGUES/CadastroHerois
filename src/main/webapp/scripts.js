/* ==========================================================================
   JavaScript Explicativo para a Academia de Super-Heróis
   ========================================================================== */

/*
  [CONCEITO 1: "DOMContentLoaded"]
  
  Tudo começa aqui! Este é um "ouvinte de evento" (Event Listener) que espera
  o navegador carregar todo o HTML antes de tentar executar nosso código.
  
  POR QUE USAR? Se nosso script tentasse encontrar um elemento (como o formulário)
  antes de ele existir na página, resultaria em um erro. Isso garante que
  o código só rode quando tudo estiver pronto.
*/
document.addEventListener('DOMContentLoaded', function() {

    /*
      [CONCEITO 2: SELEÇÃO DE ELEMENTOS DO DOM]
      
      Aqui, "capturamos" os elementos HTML com os quais queremos interagir e
      os guardamos em variáveis (constantes, neste caso). É como pegar nossas
      ferramentas antes de começar o trabalho.
      
      - document.querySelector(): Encontra o PRIMEIRO elemento que corresponde
        ao seletor CSS fornecido (ex: 'form', '#nome_heroi').
    */
    const form = document.querySelector('form');
    const nomeHeroiInput = document.querySelector('#nome_heroi');
    const identidadeSecretaInput = document.querySelector('#identidade_secreta');
    const emailInput = document.querySelector('#email');
    const termosCheckbox = document.querySelector('#termos');
    const nivelPoderInput = document.querySelector('#nivel_poder');
    const valorNivelPoderSpan = document.querySelector('#valor-nivel-poder');

    /*
      [CONCEITO 3: EVENTO DE "INPUT" E FEEDBACK EM TEMPO REAL]
      
      Vamos dar ao usuário um feedback instantâneo. Adicionamos um ouvinte
      ao slider de "Nível de Poder". O evento 'input' é disparado toda vez
      que o valor do campo muda.
      
      A função dentro do addEventListener (chamada de "callback") será
      executada toda vez que o evento acontecer.
    */
    nivelPoderInput.addEventListener('input', function() {
        // A propriedade ".value" nos dá o valor atual do input.
        // A propriedade ".textContent" nos permite alterar o texto de um elemento.
        valorNivelPoderSpan.textContent = nivelPoderInput.value;
    });


    /*
      [CONCEITO 4: O EVENTO DE "SUBMIT" E VALIDAÇÃO]
      
      Este é o evento principal do nosso formulário. Ele é disparado quando o
      usuário clica no botão "Enviar Inscrição" (type="submit").
    */
    form.addEventListener('submit', function(evento) {
        
        /*
          [CONCEITO 5: event.preventDefault()]
          
          ESTA É A LINHA MAIS IMPORTANTE DA VALIDAÇÃO DE FORMULÁRIOS!
          Por padrão, quando um formulário é enviado, a página recarrega.
          `evento.preventDefault()` impede esse comportamento padrão, nos dando
          tempo para validar os dados com JavaScript. Se a validação passar,
          nós podemos decidir o que fazer (enviar os dados de verdade ou
          apenas mostrar uma mensagem de sucesso).
        */
        evento.preventDefault();
        
        // Antes de validar, limpamos quaisquer mensagens de erro antigas.
        limparErros();

        // Chamamos nossa função de validação.
        const ehValido = validarFormulario();
        
        if (ehValido) {
            // Se tudo estiver correto...
            alert('Inscrição enviada com sucesso, herói! A Terra conta com você.');
            // Em um cenário real, aqui você enviaria os dados para um servidor.
            // Por enquanto, vamos apenas limpar o formulário.
            form.reset();
            // E resetar o span do nível de poder
            valorNivelPoderSpan.textContent = '5';
        } else {
            // Se houver erros...
            alert('Ops! Parece que há erros no seu formulário. Por favor, corrija-os.');
        }
    });

    /*
      [CONCEITO 6: FUNÇÕES PARA ORGANIZAR O CÓDIGO]
      
      Criamos uma função específica para a lógica de validação. Isso mantém
      nosso código organizado e fácil de ler.
    */
    function validarFormulario() {
        let formularioOk = true; // Começamos assumindo que o formulário é válido.

        // Validação 1: Nome de Herói (não pode estar vazio e deve ter no mínimo 3 caracteres)
        // A função .trim() remove espaços em branco do início e do fim.
        if (nomeHeroiInput.value.trim().length < 3) {
            mostrarErro(nomeHeroiInput, 'O nome de herói deve ter no mínimo 3 caracteres.');
            formularioOk = false; // Se entrar aqui, o formulário não é mais válido.
        }

        // Validação 2: Identidade Secreta (mínimo 8 caracteres)
        if (identidadeSecretaInput.value.length < 8) {
            mostrarErro(identidadeSecretaInput, 'A identidade secreta deve ter no mínimo 8 caracteres.');
            formularioOk = false;
        }

        // Validação 3: E-mail (uma verificação simples)
        if (!emailInput.value.includes('@') || !emailInput.value.includes('.')) {
            mostrarErro(emailInput, 'Por favor, insira um e-mail válido.');
            formularioOk = false;
        }

        // Validação 4: Termos e Condições
        // A propriedade ".checked" retorna true se o checkbox estiver marcado, e false caso contrário.
        if (!termosCheckbox.checked) {
            mostrarErro(termosCheckbox, 'Você deve jurar solenemente defender a Terra!');
            formularioOk = false;
        }

        return formularioOk; // Retorna true (válido) ou false (inválido).
    }

    /*
      [CONCEITO 7: FUNÇÕES AUXILIARES (HELPER FUNCTIONS)]
      
      Criar pequenas funções para tarefas repetitivas (como mostrar uma mensagem de erro)
      é uma ótima prática (princípio DRY - Don't Repeat Yourself).
    */
    function mostrarErro(input, mensagem) {
        // Cria um novo elemento <span> para a mensagem de erro
        const elementoErro = document.createElement('span');
        elementoErro.className = 'mensagem-erro'; // Adiciona a classe CSS que criamos
        elementoErro.textContent = mensagem;

        // Adiciona a classe de erro ao campo de input
        input.classList.add('campo-com-erro');

        // Insere a mensagem de erro no HTML, logo após o campo de input
        // .parentNode encontra o "pai" do elemento, e .insertBefore insere algo antes de um certo "irmão".
        input.parentNode.insertBefore(elementoErro, input.nextSibling);
    }
    
    function limparErros() {
        // Remove todas as classes de erro dos campos
        const camposComErro = document.querySelectorAll('.campo-com-erro');
        camposComErro.forEach(campo => campo.classList.remove('campo-com-erro'));
        
        // Remove todas as mensagens de erro da tela
        const mensagens = document.querySelectorAll('.mensagem-erro');
        mensagens.forEach(msg => msg.remove());
    }

});