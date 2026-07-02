import { useEffect, useState } from 'react';

function App() {
  const [dados, setDados] = useState(null);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch('https://disease.sh/v3/covid-19/countries/italy')
      .then(response => {
        if (!response.ok) throw new Error('Erro ao buscar dados');
        return response.json();
      })
      .then(data => setDados(data))
      .catch(err => setErro(err.message));
  }, []);

  return (
    <div style={{ padding: '40px 20px', fontFamily: 'sans-serif', backgroundColor: '#121212', color: '#fff', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      
      {dados && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '10px' }}>
          <img src={dados.countryInfo.flag} alt={`Bandeira da ${dados.country}`} style={{ width: '60px', borderRadius: '4px', boxShadow: '0 4px 10px rgba(0,0,0,0.5)' }} />
          <h1 style={{ margin: 0 }}>Dados do COVID-19 ({dados.country})</h1>
        </div>
      )}
      
      {erro && <p style={{ color: '#ff4a4a' }}>Erro: {erro}</p>}

      {!dados && !erro && <p style={{ color: '#aaa' }}>Buscando dados da API...</p>}

      {dados && (
        <div style={{ width: '100%', maxWidth: '500px', display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
          
          {/* Card de População */}
          <div style={{ background: '#1e1e1e', padding: '15px 20px', borderRadius: '8px', borderLeft: '5px solid #3498db' }}>
            <span style={{ color: '#aaa', fontSize: '14px' }}>🌍 População Total</span>
            <h2 style={{ margin: '5px 0 0 0' }}>{dados.population.toLocaleString()}</h2>
          </div>

          {/* Card de Casos Gerais */}
          <div style={{ background: '#1e1e1e', padding: '15px 20px', borderRadius: '8px', borderLeft: '5px solid #f1c40f' }}>
            <span style={{ color: '#aaa', fontSize: '14px' }}>📌 Casos Confirmados</span>
            <h2 style={{ margin: '5px 0 0 0' }}>{dados.cases.toLocaleString()} <span style={{ fontSize: '14px', color: '#f1c40f', fontWeight: 'normal' }}>(+{dados.todayCases.toLocaleString()} hoje)</span></h2>
          </div>

          {/* Card de Mortes */}
          <div style={{ background: '#1e1e1e', padding: '15px 20px', borderRadius: '8px', borderLeft: '5px solid #e74c3c' }}>
            <span style={{ color: '#aaa', fontSize: '14px' }}>💀 Total de Mortes</span>
            <h2 style={{ margin: '5px 0 0 0' }}>{dados.deaths.toLocaleString()} <span style={{ fontSize: '14px', color: '#e74c3c', fontWeight: 'normal' }}>(+{dados.todayDeaths.toLocaleString()} hoje)</span></h2>
          </div>

          {/* Card de Recuperados */}
          <div style={{ background: '#1e1e1e', padding: '15px 20px', borderRadius: '8px', borderLeft: '5px solid #2ecc71' }}>
            <span style={{ color: '#aaa', fontSize: '14px' }}>🟢 Recuperados</span>
            <h2 style={{ margin: '5px 0 0 0' }}>{dados.recovered.toLocaleString()}</h2>
          </div>

          {/* Card de Testes */}
          <div style={{ background: '#1e1e1e', padding: '15px 20px', borderRadius: '8px', borderLeft: '5px solid #9b59b6' }}>
            <span style={{ color: '#aaa', fontSize: '14px' }}>🧪 Testes Realizados</span>
            <h2 style={{ margin: '5px 0 0 0' }}>{dados.tests.toLocaleString()}</h2>
          </div>

        </div>
      )}
    </div>
  );
}

export default App;