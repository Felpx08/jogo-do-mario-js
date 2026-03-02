// Jogo do mario

let mario = document.querySelector('.mario'); // encontra o mario
let cano = document.querySelector('.cano'); // encontra a cano
let nuvem = document.querySelector('.nuvem'); // encontrar nuvem
let telaFim = document.querySelector('.fim'); // encontrar a tela de game over
let botaoReiniciar = document.querySelector('.reiniciar') // encontrar o botão

console.log('=== PARADA 01 ===');
console.log('Mario:' , mario);
console.log('Cano' , cano);
console.log('Nuvem' , nuvem);
console.log('Tela de Fim ' , telaFim);
console.log('Botão' , botaoReiniciar);

function pular() {
    mario.classList.add('pular');

    //Setimeout = espera uum tempo para executar algo
    setTimeout(function(){
        mario.classList.remove('pular')
    }, 500); // 500 milisegundos = 0.5 segundos     
};
document.addEventListener('click', function(){
    //mostra no console quando a tecla e pressionada
    console.log('tecla pressionada chamado funcao pular()')

    pular();


    
})

console.log (' === INICIANDO O LOOP DO JOGO ===')
console.log('agora o jogo vai comecar a verificar colisao')
let loopDoJogo = setInterval(function(){
    let posicaoCano = cano.offsetLeft;
    let posicaoMario = +window.getComputedStyle(mario).bottom.replace('px', '')
    console.log('cano' , posicaoCano, 'mario' , posicaoMario);
})  
