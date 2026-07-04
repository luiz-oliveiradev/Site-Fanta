//Criacao de uma timeline do GSAP com animacoes sincronizadas com o scroll
var tl = gsap.timeline({
  scrollTrigger: {
    trigger: '.two',
    start: '0% 95%',
    end: '70% 50%',
    scrub: true,
    markers: true, //Depuração
  }
});


tl.to(
    '#fanta',
    {
        top: '115%', //move o elemento com id fanta para 120% do topo
        left: '2%',
    },
    'orange'
); //nomeando este trecho de animação como 'orange' para sincronização

tl.to(
    '#laranja-cortada',
    {
        top: '160%', //Move o elemento com id laranja-cortada para 160% do topo
        left: '23%', //Move o elemento com id laranja-cortada para 23% da esquerda
    },
    'orange'
); //Sincroniza com a animação 'orange'

tl.to(
    '#laranja',
    {
        width: '15%', //Reduz a largura do elemento com id 'orange' para 15%
        top: '165%', //Move o elemento para 165% do topo
        right: '10%', //Move o elemento para 10% da direita
    },
    'orange'
); //Sincroniza com a animação 'orange'

tl.to(
    '#folha',
    {
        top: '165%', //Move o elemento com id folha para 110% do topo
        rotate: '600deg', //Rotaciona o elemento com id folha em 130 graus
        left: '60%', //Move o elemento com id folha para 70% da esquerda
    },
    'orange'
); //Sincroniza com a animação 'orange'

tl.to(
    '#folha2',
    {
        top: '165%', //Move o elemento com id folha para 110% do topo
        rotate: '600deg', //Rotaciona o elemento com id folha em 130 graus
        left: '0%', //Move o elemento com id folha para 70% da esquerda
    },
    'orange'
); //Sincroniza com a animação 'orange'


//CRIANDO OUTRA TIMELINE PARA A ANIMACAO DO SCROLL


var tl2 = gsap.timeline({
  scrollTrigger: {
    trigger: '.three',
    start: '0% 95%',
    end: '20% 50%', //Fim da animacao quando o topo do elemento com a classe 'three' atingir 50% da altura da tela
    scrub: true,
    markers: true, //Depuração
  },
});

//Definindo a animação dos elementos com a timeline tl2

tl2.from(
    '.lemon1',
    {
        rotate: '-90deg', //Inicia o elemento com classe 'lemon1' com uma rotação de -90 graus
        top: '110%', //Move o elemento com classe 'lemon1' para 110% do topo
        left: '-100%', //Move o elemento com classe 'lemon1' para -100% da esquerda
    },
    'ca'
); //Sincroniza com a animação 'ca'

tl2.from(
    '#cocacola',
    {
        rotate: '-90deg', //Inicia o elemento com classe 'cocacola' com uma rotação de -90 graus
        top: '100%', //Move o elemento com classe 'cocacola' para 110% do topo
        left: '-100%', //Move elemento com classe 'cocacola' para -100% da esquerda
    },
    'ca'
); //Sincroniza com a animação 'ca'

tl2.from(
    '.lemon2',
    {
        rotate: '90deg', //Inicia o elemento com classe 'lemon2' com uma rotação de -90 graus
        top: '110%', //Move o elemento com classe 'lemon2' para 110% do topo
        left: '100%', //Move o elemento com classe 'lemon2' para 100% da esquerda
    },
    'ca'
); //Sincroniza com a animação 'ca'

tl2.from(
    '#pepsi',
    {
        rotate: '90deg', //Inicia o elemento com classe 'pepsi' com uma rotação de -90 graus
        top: '110%', //Move o elemento com classe 'pepsi' para 110% do topo
        left: '100%', //Move o elemento com classe 'pepsi' para 100% da esquerda
    },
    'ca'
); //Sincroniza com a animação 'ca'

tl2.to(
    '#laranja-cortada',
    {
        width: '18%', //aumenta a largura do elemento com id laranja-cortada para 18%
        top: '204%', //Move o elemento para 204% do topo
        left: '41%', //Move o elemento para 42% da esquerda
    },
    'ca'
); //Sincroniza com a animação 'ca'

tl2.to(
    '#fanta',
    {
        width: '29%', //aumenta a largura do elemento com id laranja-cortada para 18%
        top: '210%', //Move o elemento para 204% do topo
        left: '36%', //Move o elemento para 42% da esquerda
    },
    'ca'
); //Sincroniza com a animação 'ca'
