import { experiencias } from '../data/experiencia.ts';
import { perfil } from '../data/perfil.ts';
import { curriculoEmTexto } from '../lib/curriculo-em-texto.ts';
import { listarProjetos } from '../lib/projetos.ts';

export async function GET() {
  const projetos = (await listarProjetos()).map(({ data }) => data);
  return new Response(curriculoEmTexto({ perfil, experiencias, projetos }), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
