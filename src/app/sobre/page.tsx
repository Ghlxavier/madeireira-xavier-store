import styles from './page.module.css';

export default function SobrePage() {
  return (
    <main className={styles.main}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <h1 className={styles.title}>Madeireira Xavier</h1>
          <p className={styles.subtitle}>
            Tradição, qualidade e compromisso com a excelência desde 1998
          </p>
        </div>
      </section>

      {/* Seção: Quem Somos */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Quem Somos</h2>
          <div className={styles.content}>
            <p>
              A Madeireira Xavier é uma empresa de referência no mercado de madeiras nobres e 
              tratadas, com mais de 25 anos de experiência no atendimento a profissionais, 
              empreendedores e construtoras de todo o Brasil.
            </p>
            <p>
              Fundada em 1998, nascemos do compromisso de fornecer produtos de qualidade excepcional, 
              com pontualidade na entrega e preços competitivos. Ao longo de duas décadas e meia, 
              consolidamos uma reputação sólida no mercado madeireiro brasileiro.
            </p>
            <p>
              Nossa missão é ser o fornecedor preferido de madeiras de qualidade, oferecendo 
              produtos que combinam durabilidade, beleza e sustentabilidade. Acreditamos que 
              cada projeto merece os melhores materiais e o melhor atendimento.
            </p>
          </div>
        </div>
      </section>

      {/* Seção: Valores */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Nossos Valores</h2>
          <div className={styles.values}>
            <div className={styles.valueCard}>
              <span className={styles.valueIcon}>🎯</span>
              <h3>Qualidade</h3>
              <p>
                Cada madeira é selecionada e inspecionada rigorosamente para garantir 
                os mais altos padrões de qualidade.
              </p>
            </div>
            <div className={styles.valueCard}>
              <span className={styles.valueIcon}>⏰</span>
              <h3>Pontualidade</h3>
              <p>
                Entrega no prazo é compromisso. Nossa logística eficiente garante 
                que você receba seus produtos quando prometido.
              </p>
            </div>
            <div className={styles.valueCard}>
              <span className={styles.valueIcon}>🤝</span>
              <h3>Confiabilidade</h3>
              <p>
                Relacionamentos duradouros construídos na base da honestidade e 
                transparência com nossos clientes.
              </p>
            </div>
            <div className={styles.valueCard}>
              <span className={styles.valueIcon}>🌱</span>
              <h3>Sustentabilidade</h3>
              <p>
                Comprometidos com práticas eco-responsáveis e reforestamento, 
                pensando no futuro do planeta.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção: História */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Nossa História</h2>
          <div className={styles.timeline}>
            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>1998</div>
              <div className={styles.timelineContent}>
                <h3>Fundação</h3>
                <p>Madeireira Xavier é fundada com o objetivo de oferecer madeiras de qualidade premium.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>2005</div>
              <div className={styles.timelineContent}>
                <h3>Expansão Regional</h3>
                <p>Ampliamos nossas operações e começamos a atender clientes em todo o Brasil.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>2012</div>
              <div className={styles.timelineContent}>
                <h3>Certificações</h3>
                <p>Obtemos certificações internacionais de qualidade e sustentabilidade.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>2020</div>
              <div className={styles.timelineContent}>
                <h3>Transformação Digital</h3>
                <p>Lançamos nossa plataforma online para facilitar a experiência dos clientes.</p>
              </div>
            </div>
            <div className={styles.timelineItem}>
              <div className={styles.timelineYear}>2024</div>
              <div className={styles.timelineContent}>
                <h3>Inovação Contínua</h3>
                <p>Expandimos nosso catálogo e melhoramos continuamente nossos serviços.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção: Números */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Nossos Números</h2>
          <div className={styles.stats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>25+</span>
              <span className={styles.statLabel}>Anos de Experiência</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>1000+</span>
              <span className={styles.statLabel}>Clientes Satisfeitos</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>50+</span>
              <span className={styles.statLabel}>Tipos de Madeira</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>27</span>
              <span className={styles.statLabel}>Estados Atendidos</span>
            </div>
          </div>
        </div>
      </section>

      {/* Seção: Equipe */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Nossa Equipe</h2>
          <div className={styles.teamContent}>
            <p>
              Nossa equipe é composta por profissionais apaixonados por madeira e dedicados 
              a oferecer o melhor atendimento. Com décadas de experiência combinada, nossos 
              especialistas conhecem profundamente cada tipo de madeira em nosso catálogo.
            </p>
            <p>
              Estamos sempre dispostos a ajudar você a encontrar a madeira perfeita para 
              seu projeto, oferecendo consultoria técnica gratuita e recomendações personalizadas.
            </p>
          </div>
        </div>
      </section>

      {/* Seção: Por que nos escolher */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Por que Escolher Madeireira Xavier</h2>
          <div className={styles.advantages}>
            <div className={styles.advantageItem}>
              <h3>✓ Qualidade Garantida</h3>
              <p>Todas as madeiras passam por rigoroso controle de qualidade</p>
            </div>
            <div className={styles.advantageItem}>
              <h3>✓ Variedade Premium</h3>
              <p>Mais de 50 tipos de madeiras nobres, tratadas e reflorestadas</p>
            </div>
            <div className={styles.advantageItem}>
              <h3>✓ Entrega Rápida</h3>
              <p>Logística eficiente que garante entrega em todo o Brasil</p>
            </div>
            <div className={styles.advantageItem}>
              <h3>✓ Suporte Especializado</h3>
              <p>Equipe técnica disponível para orientações e consultoria</p>
            </div>
            <div className={styles.advantageItem}>
              <h3>✓ Preços Competitivos</h3>
              <p>Parcerias diretas com fornecedores garantem os melhores valores</p>
            </div>
            <div className={styles.advantageItem}>
              <h3>✓ Sustentabilidade</h3>
              <p>Comprometidos com práticas eco-responsáveis e reforestamento</p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção: CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <h2 className={styles.ctaTitle}>Pronto para Começar?</h2>
          <p className={styles.ctaSubtitle}>
            Explore nosso catálogo de madeiras e encontre exatamente o que você precisa
          </p>
          <a href="/catalogo" className={styles.ctaButton}>
            Explorar Catálogo
          </a>
        </div>
      </section>
    </main>
  );
}