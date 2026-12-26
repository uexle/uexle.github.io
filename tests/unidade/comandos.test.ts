import assert from 'node:assert/strict';
import { test } from 'node:test';
import { comandos, encontrar, normalizar, sugerir } from '../../src/lib/comandos.ts';

test('normaliza acentos, maiúsculas e espaços', () => {
  assert.equal(normalizar('  /Experiência '), '/experiencia');
});

test('só sugere depois da barra', () => {
  assert.deepEqual(sugerir(''), []);
  assert.deepEqual(sugerir('projetos'), []);
  assert.equal(sugerir('/').length, comandos.length);
  assert.deepEqual(sugerir('/c'), ['/contato', '/curriculo']);
  assert.deepEqual(sugerir('/xyz'), []);
});

test('encontra o comando com ou sem barra', () => {
  assert.equal(encontrar('/projetos'), '/projetos');
  assert.equal(encontrar('Formação'), '/formacao');
  assert.equal(encontrar('/pro'), undefined);
  assert.equal(encontrar(''), undefined);
});
