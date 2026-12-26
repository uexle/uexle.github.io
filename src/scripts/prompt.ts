import { encontrar, sugerir, type NomeDeComando } from '../lib/comandos.ts';
import { alternarTema } from './tema.ts';

const prompt = document.querySelector<HTMLElement>('#prompt')!;
const formulario = prompt.querySelector('form')!;
const campo = prompt.querySelector('input')!;
const menu = prompt.querySelector<HTMLElement>('#menu')!;
const lugar = prompt.querySelector<HTMLElement>('#lugar')!;
const aviso = prompt.querySelector<HTMLElement>('#aviso')!;
const opcoes = [...menu.querySelectorAll<HTMLElement>('[role=option]')];
const secoes = [...document.querySelectorAll<HTMLElement>('main section[id]')];

let sugestoes: NomeDeComando[] = [];
let selecionada = 0;
let relogio: number | undefined;

function atualizarMenu() {
  sugestoes = sugerir(campo.value);
  selecionada = Math.min(selecionada, Math.max(0, sugestoes.length - 1));
  const atual = sugestoes[selecionada];

  for (const opcao of opcoes) {
    const nome = opcao.dataset.comando as NomeDeComando;
    opcao.hidden = !sugestoes.includes(nome);
    opcao.ariaSelected = String(nome === atual);
  }

  menu.hidden = !atual;
  campo.ariaExpanded = String(Boolean(atual));
  if (atual) campo.setAttribute('aria-activedescendant', `comando-${atual.slice(1)}`);
  else campo.removeAttribute('aria-activedescendant');
}

function escrever(texto: string) {
  campo.value = texto;
  selecionada = 0;
  atualizarMenu();
}

function avisar(texto: string) {
  aviso.textContent = texto;
  clearTimeout(relogio);
  relogio = window.setTimeout(() => (aviso.textContent = ''), 4000);
}

function executar(comando: NomeDeComando | undefined) {
  escrever('');
  switch (comando) {
    case undefined:
      avisar('Comando não encontrado. Digite / para ver a lista.');
      break;
    case '/tema':
      avisar(`Tema ${alternarTema()} aplicado.`);
      break;
    case '/curriculo':
      document.querySelector<HTMLAnchorElement>('#baixar-pdf')?.click();
      avisar('Baixando o currículo.');
      break;
    default:
      campo.blur();
      location.hash = comando.slice(1);
  }
}

campo.addEventListener('input', () => {
  selecionada = 0;
  atualizarMenu();
});

campo.addEventListener('keydown', (evento) => {
  if (!sugestoes.length) return;
  switch (evento.key) {
    case 'ArrowDown':
    case 'ArrowUp': {
      const passo = evento.key === 'ArrowDown' ? 1 : -1;
      selecionada = (selecionada + passo + sugestoes.length) % sugestoes.length;
      atualizarMenu();
      break;
    }
    case 'Tab':
      if (evento.shiftKey || campo.value === sugestoes[selecionada]) return;
      escrever(sugestoes[selecionada]!);
      break;
    case 'Escape':
      escrever('');
      break;
    default:
      return;
  }
  evento.preventDefault();
});

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  if (campo.value.trim()) executar(sugestoes[selecionada] ?? encontrar(campo.value));
});

menu.addEventListener('pointerdown', (evento) => evento.preventDefault());
menu.addEventListener('click', (evento) => {
  const opcao = (evento.target as Element).closest<HTMLElement>('[data-comando]');
  if (opcao) executar(opcao.dataset.comando as NomeDeComando);
});

document.addEventListener('keydown', (evento) => {
  const digitando = (evento.target as Element).closest('input');
  if (evento.key !== '/' || digitando || evento.ctrlKey || evento.metaKey || evento.altKey) return;
  evento.preventDefault();
  campo.focus({ preventScroll: true });
  escrever('/');
});

/** A linha de status mostra a última seção que passou pela parte de cima da tela. */
function atualizarLugar() {
  const { scrollHeight } = document.documentElement;
  const noFim = scrollY > 0 && innerHeight + scrollY >= scrollHeight - 2;
  const atual = noFim
    ? secoes.at(-1)
    : secoes.findLast((secao) => secao.getBoundingClientRect().top < innerHeight * 0.4);
  const texto = atual ? `~/weslei/${atual.id}` : '~/weslei';
  if (lugar.textContent !== texto) lugar.textContent = texto;
}

let agendado = false;
addEventListener(
  'scroll',
  () => {
    if (agendado) return;
    agendado = true;
    requestAnimationFrame(() => {
      agendado = false;
      atualizarLugar();
    });
  },
  { passive: true },
);
atualizarLugar();
