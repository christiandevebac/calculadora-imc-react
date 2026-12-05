import { useState } from 'react';
import './App.css';

function App() {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');

  const calcularIMC = () => {
    const alt = parseFloat(String(altura).replace(',', '.'));
    const pes = parseFloat(String(peso).replace(',', '.'));

    if (!alt || !pes || alt <= 0 || pes <= 0) return null;

    const imc = pes / (alt * alt);
    return imc;
  };

  const imc = calcularIMC();

  const obterClassificacao = (valorImc) => {
    if (valorImc === null) return '';
    if (valorImc < 18.5) return 'abaixo';
    if (valorImc < 25) return 'normal';
    if (valorImc < 30) return 'sobrepeso';
    if (valorImc < 35) return 'obesidade1';
    if (valorImc < 40) return 'obesidade2';
    return 'obesidade3';
  };

  const faixaAtual = obterClassificacao(imc);

  const tabelaIMC = [
    { id: 'abaixo', faixa: 'Menor que 18,5', classificacao: 'Abaixo do peso' },
    { id: 'normal', faixa: '18,5 a 24,9', classificacao: 'Peso normal' },
    { id: 'sobrepeso', faixa: '25,0 a 29,9', classificacao: 'Sobrepeso' },
    { id: 'obesidade1', faixa: '30,0 a 34,9', classificacao: 'Obesidade Grau I' },
    { id: 'obesidade2', faixa: '35,0 a 39,9', classificacao: 'Obesidade Grau II' },
    { id: 'obesidade3', faixa: 'Maior ou igual a 40,0', classificacao: 'Obesidade Grau III' },
  ];

  return (
    <div className="container">
      <header className="header">
        <h1>Calculadora de IMC</h1>
        <p>Informe sua altura (em metros) e seu peso (em kg)</p>
      </header>

      <form className="form" onSubmit={(e) => e.preventDefault()}>
        <div className="input-group">
          <label htmlFor="altura">Altura (m)</label>
          <input
            id="altura"
            type="number"
            step="0.01"
            placeholder="Ex: 1.75"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label htmlFor="peso">Peso (kg)</label>
          <input
            id="peso"
            type="number"
            step="0.1"
            placeholder="Ex: 70.5"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
          />
        </div>
      </form>

      {imc !== null && (
        <div className="result-card">
          <span>Seu IMC é:</span>
          <strong>{imc.toFixed(2)}</strong>
        </div>
      )}

      <table className="imc-table">
        <thead>
          <tr>
            <th>IMC</th>
            <th>Classificação</th>
          </tr>
        </thead>
        <tbody>
          {tabelaIMC.map((item) => (
            <tr
              key={item.id}
              className={faixaAtual === item.id ? 'destaque' : ''}
            >
              <td>{item.faixa}</td>
              <td>{item.classificacao}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;

