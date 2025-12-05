import './App.css'

function App() {
  return (
    <div className="app">
      {/* ヘッダー */}
      <header className="header">
        <nav className="nav">
          <h1 className="logo">Portfolio</h1>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </header>

      {/* ヒーローセクション */}
      <section className="hero">
        <div className="hero-content">
          <h2 className="hero-subtitle">こんにちは、私は</h2>
          <h1 className="hero-title">Web Developer</h1>
          <p className="hero-description">
            フロントエンドとバックエンドの開発に情熱を持つエンジニアです。
            モダンな技術を使用して、ユーザー体験を向上させるアプリケーションを構築します。
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">プロジェクトを見る</a>
            <a href="#contact" className="btn btn-secondary">お問い合わせ</a>
          </div>
        </div>
      </section>

      {/* Aboutセクション */}
      <section id="about" className="section about">
        <div className="container">
          <h2 className="section-title">About Me</h2>
          <div className="about-content">
            <div className="about-text">
              <p>
                私は、ユーザー中心のWebアプリケーションを作成することに情熱を持っています。
                クリーンなコード、優れたユーザー体験、そして継続的な学習を大切にしています。
              </p>
              <p>
                新しい技術を学び、チャレンジングなプロジェクトに取り組むことを楽しんでいます。
                チームワークを重視し、効果的なコミュニケーションを心がけています。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skillsセクション */}
      <section id="skills" className="section skills">
        <div className="container">
          <h2 className="section-title">Skills</h2>
          <div className="skills-grid">
            <div className="skill-card">
              <h3>フロントエンド</h3>
              <ul>
                <li>React / TypeScript</li>
                <li>HTML5 / CSS3</li>
                <li>Tailwind CSS</li>
                <li>Vite / Webpack</li>
              </ul>
            </div>
            <div className="skill-card">
              <h3>バックエンド</h3>
              <ul>
                <li>Node.js / Express</li>
                <li>Python / Django</li>
                <li>REST API</li>
                <li>PostgreSQL / MongoDB</li>
              </ul>
            </div>
            <div className="skill-card">
              <h3>ツール・その他</h3>
              <ul>
                <li>Git / GitHub</li>
                <li>Docker</li>
                <li>CI/CD</li>
                <li>Agile / Scrum</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projectsセクション */}
      <section id="projects" className="section projects">
        <div className="container">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-image">
                <div className="placeholder-image">Project 1</div>
              </div>
              <div className="project-content">
                <h3>Eコマースプラットフォーム</h3>
                <p>React、Node.js、MongoDBを使用したフルスタックのEコマースアプリケーション</p>
                <div className="project-tags">
                  <span className="tag">React</span>
                  <span className="tag">Node.js</span>
                  <span className="tag">MongoDB</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">
                <div className="placeholder-image">Project 2</div>
              </div>
              <div className="project-content">
                <h3>タスク管理アプリ</h3>
                <p>TypeScriptとReactを使用したモダンなタスク管理ツール</p>
                <div className="project-tags">
                  <span className="tag">TypeScript</span>
                  <span className="tag">React</span>
                  <span className="tag">Vite</span>
                </div>
              </div>
            </div>
            <div className="project-card">
              <div className="project-image">
                <div className="placeholder-image">Project 3</div>
              </div>
              <div className="project-content">
                <h3>ブログプラットフォーム</h3>
                <p>Next.jsとTailwind CSSで構築された高速なブログサイト</p>
                <div className="project-tags">
                  <span className="tag">Next.js</span>
                  <span className="tag">Tailwind</span>
                  <span className="tag">MDX</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contactセクション */}
      <section id="contact" className="section contact">
        <div className="container">
          <h2 className="section-title">Contact</h2>
          <div className="contact-content">
            <p className="contact-description">
              プロジェクトのご相談や、お仕事の依頼などお気軽にお問い合わせください。
            </p>
            <div className="contact-links">
              <a href="mailto:hello@example.com" className="contact-link">
                <span>📧</span>
                <span>hello@example.com</span>
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span>💻</span>
                <span>GitHub</span>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span>💼</span>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* フッター */}
      <footer className="footer">
        <p>&copy; 2024 Portfolio. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
