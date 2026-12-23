const steps: [string, string][] = [
  ['Traga seus produtos', 'Tem planilha ou o XML da nota do fornecedor? A Lojario lê e cadastra. Você só confere.'],
  ['Faça a primeira venda', 'Abra o caixa, toque nos produtos e confirme. Se travar, o Lio explica a tela para você.'],
  ['Siga os avisos', 'Quanto mais a loja vende, mais a IA entende o ritmo dela e avisa o que merece atenção.'],
];

export function Start() {
  return (
    <section className="wrap start" id="como-comeca">
      <h2>Começar é simples, mesmo para quem não gosta de computador.</h2>
      <ol>{steps.map(([title, text]) => <li key={title}><h3>{title}</h3><p>{text}</p></li>)}</ol>
    </section>
  );
}
