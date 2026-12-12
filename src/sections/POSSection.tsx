import { useState } from 'react';
import { Check, Minus, Plus, Search, ShoppingBag } from 'lucide-react';
import { money } from '../lib/store';
import { track } from '../lib/analytics';

const products = [
  { name: 'Camiseta Essential', sku: 'CMS-01', price: 89.9, stock: 8 },
  { name: 'Calça Slim', sku: 'CLC-02', price: 199, stock: 5 },
  { name: 'Boné Classic', sku: 'BNE-03', price: 99, stock: 3 },
  { name: 'Bermuda Sarja', sku: 'BRM-04', price: 149, stock: 24 },
];

export default function POSSection() {
  const [query, setQuery] = useState('');
  const [qty, setQty] = useState([1, 0, 0, 0]);
  const [discount, setDiscount] = useState(false);
  const [payment, setPayment] = useState('Pix');
  const [done, setDone] = useState(false);
  const subtotal = products.reduce((sum, product, i) => sum + product.price * qty[i], 0);
  const total = subtotal && subtotal - (discount ? 15 : 0);
  const matches = (value: string) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  const visible = products
    .map((p, i) => ({ ...p, i }))
    .filter((p) => matches(p.name + ' ' + p.sku).includes(matches(query.trim())));
  function change(index: number, step: number) {
    setQty((current) =>
      current.map((n, i) => (i === index ? Math.max(0, Math.min(products[i].stock, n + step)) : n)),
    );
  }
  function reset() {
    setDone(false);
    setQty(products.map(() => 0));
    setQuery('');
    setDiscount(false);
    setPayment('Pix');
  }

  return (
    <div className="grid surface pos">
      <div>
        <label className="search">
          <Search />
          <input
            type="search"
            aria-label="Buscar produto"
            placeholder="Buscar por nome ou código"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <div className="catalog">
          {visible.map(({ name, sku, price, stock, i }) => (
            <button
              key={sku}
              onClick={() => change(i, 1)}
              disabled={done || qty[i] === stock}
              aria-label={'Adicionar ' + name}
            >
              <strong>{name}</strong>
              <small>
                {sku} · {stock - qty[i]} disponíveis
              </small>
              <span className="row">
                {money(price)}
                <Plus />
              </span>
            </button>
          ))}
          {!visible.length && <p role="status">Nenhum produto encontrado.</p>}
        </div>
      </div>
      <div className="cart">
        <h3>
          <ShoppingBag /> Venda de exemplo
        </h3>
        {products.map(
          ({ name, price, sku }, i) =>
            qty[i] > 0 && (
              <div className="row line" key={sku}>
                <span>
                  {qty[i]} × {name}
                </span>
                <strong>{money(price * qty[i])}</strong>
                {!done && (
                  <button aria-label={'Remover uma unidade de ' + name} onClick={() => change(i, -1)}>
                    <Minus />
                  </button>
                )}
              </div>
            ),
        )}
        {!subtotal && <p>Escolha um produto para começar.</p>}
        {!done && (
          <label className="discount">
            <input
              type="checkbox"
              checked={discount}
              disabled={!subtotal}
              onChange={(e) => setDiscount(e.target.checked)}
            />
            Aplicar R$ 15 de desconto
          </label>
        )}
        {done && discount && <p>Desconto de R$ 15 aplicado</p>}
        <div className="row total" aria-live="polite">
          Total <strong>{money(total)}</strong>
        </div>
        {done ? (
          <>
            <p className="success" role="status">
              <Check /> Venda simulada em {payment}. Nenhum pagamento foi realizado.
            </p>
            <button className="btn secondary" onClick={reset}>
              Nova simulação
            </button>
          </>
        ) : (
          <>
            <div className="switch" role="group" aria-label="Pagamento">
              {['Pix', 'Cartão', 'Dinheiro'].map((method) => (
                <button
                  key={method}
                  aria-pressed={payment === method}
                  onClick={() => setPayment(method)}
                >
                  {method}
                </button>
              ))}
            </div>
            <button
              className="btn primary"
              disabled={!subtotal}
              onClick={() => {
                setDone(true);
                track('demo_sale');
              }}
            >
              Simular venda
            </button>
          </>
        )}
      </div>
    </div>
  );
}
