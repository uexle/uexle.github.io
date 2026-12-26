import { getCollection } from 'astro:content';

export async function listarProjetos() {
  const projetos = await getCollection('projetos');
  return projetos.sort((a, b) => a.data.ordem - b.data.ordem);
}
