import './App.css';

const features = [
  {
    title: '간편한 시작',
    description: 'Vite + React로 빠르게 개발을 시작하고 배포하세요.',
  },
  {
    title: '반응형 디자인',
    description: '모바일과 데스크톱 어디서나 자연스럽게 보입니다.',
  },
  {
    title: '확장 가능한 구조',
    description: '컴포넌트 기반 구조로 기능을 쉽게 확장할 수 있어요.',
  },
];

function App() {
  return (
    <div className="app">
      <header className="hero">
        <span className="badge">NEW PROJECT</span>
        <h1>Mangoting</h1>
        <p>
          새 React 프로젝트에 오신 것을 환영합니다. 필요한 기능을 빠르게
          추가하고, 팀과 함께 성장시키세요.
        </p>
        <div className="actions">
          <button className="primary">프로젝트 시작</button>
          <button className="ghost">문서 보기</button>
        </div>
      </header>

      <section className="grid">
        {features.map((feature) => (
          <article key={feature.title} className="card">
            <h2>{feature.title}</h2>
            <p>{feature.description}</p>
          </article>
        ))}
      </section>

      <footer className="footer">
        <p>🍋 Mangoting에서 오늘의 아이디어를 바로 실행해보세요.</p>
      </footer>
    </div>
  );
}

export default App;
