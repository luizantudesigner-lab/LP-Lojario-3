import { useInView } from '../lib/hooks';
import { Lio } from '../components/Lio';

const steps: [string, string, string][] = [
  ['Traga o que você já tem', 'Importe produtos e clientes por planilha, ou os produtos pelo XML da nota. Você confere antes de salvar.', 'produtos.xlsx, 248 itens'],
  ['Chame a equipe', 'Cada funcionário recebe um convite por e-mail e cria o próprio acesso.', '3 convites aceitos'],
  ['Abra o caixa', 'Da primeira venda em diante, o Lio lê os números e começa a avisar. Se travar em alguma tela, ele ensina a preencher.', 'Caixa aberto às 09:02'],
];

export function Install() {
  const [ref, seen] = useInView<HTMLDivElement>(true, 0.45);
  return (
    <section className="wrap install" id="como-comeca">
      <div className="install-head">
        <h2>Instalar é mais simples do que parece.</h2>
        <p className="lead">Não precisa trocar de computador nem entender de tecnologia. A Lojario abre no navegador e pode virar aplicativo no computador, no iPhone e no Android.</p>
      </div>
      <div className="install-run" ref={ref} data-run={seen}>
        <div className="install-bar"><i /><Lio scene="box" size={120} /></div>
        <ol>{steps.map(([title, text, status]) => <li key={title}><h3>{title}</h3><p>{text}</p><small>{status}</small></li>)}</ol>
      </div>
    </section>
  );
}
