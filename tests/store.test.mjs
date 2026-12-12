import test from 'node:test';
import assert from 'node:assert/strict';
import { estimate, inquiry, plans, checkout } from '../src/lib/store.ts';

test('cada e-mail tem nome, valor promocional e renovação do plano escolhido', () => {
  for (const [index, plan] of plans.entries()) {
    const uri = new URL(inquiry(plan));
    const body = uri.searchParams.get('body');
    assert.equal(uri.protocol, 'mailto:');
    assert.equal(uri.pathname, 'contato@lojario.com.br');
    assert.ok(uri.searchParams.get('subject').includes(plan.name));
    assert.ok(body.includes(plan.name));
    assert.ok(!body.includes(plans[1 - index].name));
    assert.ok(body.includes(index ? '79,90' : '49,90'));
    assert.ok(body.includes(index ? '199,90' : '129,90'));
  }
});

test('somente um checkout HTTPS válido substitui o contato', () => {
  for (const url of [
    undefined,
    '',
    '/checkout',
    'http://example.org',
    'javascript:alert(1)',
    'https://u:p@example.org/',
  ]) {
    assert.equal(checkout(url), undefined);
  }
  assert.equal(checkout('https://example.org/?plan=1'), 'https://example.org/?plan=1');
});

test('o saldo usa a mensalidade integral e mostra valores negativos', () => {
  assert.deepEqual(estimate(10, 25, 30, plans[0].regular), { savedHours: 13, gross: 325, net: 195.1 });
  assert.equal(estimate(10, 25, 30, plans[1].regular).net, 125.1);
  assert.equal(estimate(10, 25, 0, plans[0].regular).net, -129.9);
});
