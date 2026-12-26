import assert from 'node:assert/strict';
import { test } from 'node:test';
import { experiencias } from '../../src/data/experiencia.ts';
import { perfil } from '../../src/data/perfil.ts';
import { curriculoEmTexto, quebrar } from '../../src/lib/curriculo-em-texto.ts';

test('quebra linhas longas com recuo', () => {
  const linhas = quebrar('palavra '.repeat(40), '    ').split('\n');
  assert.ok(linhas.length > 1);
  assert.ok(linhas.every((linha) => linha.length <= 78 && linha.startsWith('    palavra')));
});

test('currículo cabe em 80 colunas e traz todas as empresas', () => {
  const projetos = [{ nome: 'Projeto', ano: '2026', resumo: 'Um resumo', links: [] }];
  const texto = curriculoEmTexto({ perfil, experiencias, projetos });
  assert.ok(texto.split('\n').every((linha) => linha.length <= 80));
  for (const { empresa } of experiencias) assert.ok(texto.includes(empresa));
  assert.ok(texto.includes('Projeto (2026)'));
});
