import assert from 'node:assert/strict';
import { test } from 'node:test';
import { aplicarRegra, destacarGrupos, destacarMarcadores } from '../../src/lib/regra.ts';

const REGRA = 'https://app\\.example\\.com/(.*)';
const DESTINO = 'https://staging.example.com/$1';

test('leva o trecho capturado para o destino', () => {
  assert.deepEqual(aplicarRegra(' https://app.example.com/pedidos/1042 ', REGRA, DESTINO), [
    { texto: 'https://staging.example.com/', destaque: false },
    { texto: 'pedidos/1042', destaque: true },
  ]);
});

test('devolve null quando o endereço não combina', () => {
  assert.equal(aplicarRegra('https://outro.example.com/', REGRA, DESTINO), null);
});

test('omite uma captura vazia', () => {
  assert.deepEqual(aplicarRegra('https://app.example.com/', REGRA, DESTINO), [
    { texto: 'https://staging.example.com/', destaque: false },
  ]);
});

test('destaca grupos e marcadores', () => {
  assert.deepEqual(destacarGrupos('a/(\\d+)/b'), [
    { texto: 'a/', destaque: false },
    { texto: '(\\d+)', destaque: true },
    { texto: '/b', destaque: false },
  ]);
  assert.deepEqual(destacarMarcadores('x/$1/$2'), [
    { texto: 'x/', destaque: false },
    { texto: '$1', destaque: true },
    { texto: '/', destaque: false },
    { texto: '$2', destaque: true },
  ]);
});
