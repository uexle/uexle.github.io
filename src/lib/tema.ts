export const CHAVE_TEMA = 'tema';
export const CORES_DO_NAVEGADOR = { escuro: '#15171a', claro: '#fcfcfb' } as const;

/**
 * Roda no <head>, antes da primeira pintura: aplica o tema salvo sem piscar e avisa ao CSS que há
 * JavaScript. O hash deste texto entra na política de segurança em astro.config.mjs.
 */
export const SCRIPT_INICIAL = `(()=>{const r=document.documentElement;r.dataset.js='';try{if(localStorage.getItem('${CHAVE_TEMA}')==='claro'&&!r.dataset.temaFixo){r.dataset.tema='claro';document.querySelector('meta[name=theme-color]').content='${CORES_DO_NAVEGADOR.claro}'}}catch{}})()`;
