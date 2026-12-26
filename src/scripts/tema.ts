import { CHAVE_TEMA, CORES_DO_NAVEGADOR } from '../lib/tema.ts';

export function alternarTema() {
  const raiz = document.documentElement;
  const tema = raiz.dataset.tema === 'claro' ? 'escuro' : 'claro';
  raiz.dataset.tema = tema;
  document
    .querySelector<HTMLMetaElement>('meta[name=theme-color]')
    ?.setAttribute('content', CORES_DO_NAVEGADOR[tema]);
  try {
    localStorage.setItem(CHAVE_TEMA, tema);
  } catch {
    // Navegação privada pode bloquear o armazenamento: a troca vale só nesta visita.
  }
  return tema;
}
