import React from 'react'
import './App.css'

function App() {
  const services = [
    { 
      id: 1, 
      name: "Troca de junta do carter", 
      price: "R$ 250 - 300",
      description: "Substituição completa da junta do carter",
      icon: "🔧"
    },
    { 
      id: 2, 
      name: "Lavagem da máquina", 
      price: "R$ 150",
      description: "Limpeza completa e detalhada",
      icon: "💦"
    },
    { 
      id: 3, 
      name: "Substituição de juntas e calibragem", 
      price: "R$ 200",
      description: "Junta da tampa de válvulas, borrachas e calibragem",
      icon: "⚙️"
    },
    { 
      id: 4, 
      name: "Reparo de vazamentos hidráulicos", 
      price: "R$ 150",
      description: "Substituição de mangueiras e componentes hidráulicos",
      icon: "🔍"
    },
    { 
      id: 5, 
      name: "Chicote elétrico completo", 
      price: "R$ 3.500",
      description: "Retirada, recuperação e montagem do chicote elétrico",
      icon: "🔌"
    },
    { 
      id: 6, 
      name: "Substituição de painel", 
      price: "R$ 200",
      description: "Troca e instalação de painel elétrico",
      icon: "📱"
    }
  ]

  return (
    <div className="App">
      {/* Hero Section */}
      <header className="hero">
        <div className="container">
          <h1>Carlos Leandro</h1>
          <p className="specialty">Especialista em máquinas pesadas</p>
          <p className="subtitle">Mecânica e elétrica</p>
          <div className="hero-content">
            <div className="benefits">
              <ul className="benefits-list">
                <li>✓ Atendimento personalizado</li>
                <li>✓ Experiência com todas as marcas</li>
                <li>✓ Orçamento sem compromisso</li>
              </ul>
            </div>
            <p className="equipment">
              Escavadeiras • Retroescavadeiras • Minicarregadeiras<br/>
              Tratores agrícolas • Perfuratrizes • Caminhões
            </p>
            <div className="cta-group">
              <div className="button-container">
                <button onClick={() => window.location.href='tel:5585996808070'} className="action-button call-button">
                  <span className="button-content">
                    <svg className="button-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20.01 15.38c-1.23 0-2.42-.2-3.53-.56a.977.977 0 00-1.01.24l-1.57 1.97c-2.83-1.35-5.48-3.9-6.89-6.83l1.95-1.66c.27-.28.35-.67.24-1.02-.37-1.11-.56-2.3-.56-3.53 0-.54-.45-.99-.99-.99H4.19C3.65 3 3 3.24 3 3.99 3 13.28 10.73 21 20.01 21c.71 0 .99-.63.99-1.18v-3.45c0-.54-.45-.99-.99-.99z"/>
                    </svg>
                    Ligar agora
                  </span>
                </button>
                <button onClick={() => window.open('https://wa.me/5585996808070', '_blank')} className="action-button whatsapp-button">
                  <span className="button-content">
                    <svg className="button-icon" viewBox="0 0 24 24" fill="currentColor">
                      <path fillRule="evenodd" clipRule="evenodd" d="M18.403 5.633A8.919 8.919 0 0 0 12.053 3c-4.948 0-8.976 4.027-8.978 8.977 0 1.582.413 3.126 1.198 4.488L3 21l4.759-1.249c1.312.715 2.788 1.092 4.29 1.093h.004c4.947 0 8.975-4.027 8.977-8.977a8.962 8.962 0 0 0-2.627-6.234m-6.35 13.812h-.003a7.446 7.446 0 0 1-3.798-1.041l-.272-.162-2.824.741.753-2.753-.177-.282a7.448 7.448 0 0 1-1.141-3.971c.002-4.114 3.349-7.461 7.465-7.461a7.413 7.413 0 0 1 5.275 2.188 7.42 7.42 0 0 1 2.183 5.279c-.002 4.114-3.349 7.462-7.461 7.462m4.093-5.589c-.225-.113-1.327-.655-1.533-.73-.205-.075-.354-.112-.504.112s-.58.729-.711.879-.262.168-.486.056-.947-.349-1.804-1.113c-.667-.595-1.117-1.329-1.248-1.554s-.014-.346.099-.458c.101-.1.224-.262.336-.393.112-.131.149-.224.224-.374s.038-.281-.019-.393c-.056-.113-.505-1.217-.692-1.666-.181-.435-.366-.377-.504-.383a9.65 9.65 0 0 0-.429-.008.826.826 0 0 0-.599.28c-.206.225-.785.767-.785 1.871s.804 2.171.916 2.321c.112.15 1.582 2.415 3.832 3.387.536.231.954.369 1.279.473.537.171 1.026.146 1.413.089.431-.064 1.327-.542 1.514-1.066.187-.524.187-.973.131-1.067-.056-.094-.207-.151-.43-.263"/>
                    </svg>
                    WhatsApp
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Services Section */}
      <section className="services">
        <div className="container">
          <h2>Serviços e Valores</h2>
          <div className="services-grid">
            {services.map(service => (
              <div key={service.id} className="service-card">
                <div className="service-header">
                  <span className="service-icon">{service.icon}</span>
                  <span className="service-price">{service.price}</span>
                </div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default App