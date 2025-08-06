// src/App.jsx
// src/App.jsx
import ProdutoCard from "./components/ProdutoCard";
import "./App.css";

// Estilos para o App - DEVEM VIR ANTES DA FUNÇÃO!
const headerStyle = {
  textAlign: "center",
  marginBottom: "40px",
  padding: "20px",
};

const titleStyle = {
  fontSize: "2.5rem",
  color: "#1f2937",
  marginBottom: "8px",
  fontWeight: "700",
};

const subtitleStyle = {
  fontSize: "1.1rem",
  color: "#6b7280",
  margin: "0",
};

const containerStyle = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "16px",
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "0 20px",
};

function App() {
  return (
    <div className="App">
      <header style={headerStyle}>
        <h1 style={titleStyle}>🛒 Exercício 2 - Cartões de Produto</h1>
        <p style={subtitleStyle}>Componentes React com Props</p>
      </header>

      <main style={containerStyle}>
        <ProdutoCard
          nome="Smartphone Samsung Galaxy S24"
          preco={899.99}
          descricao="Celular com tela de 6.1 polegadas, 128GB de armazenamento e câmera tripla de alta qualidade para fotos profissionais."
        />

        <ProdutoCard
          nome="Notebook Dell Inspiron 15"
          preco={2499.9}
          descricao="Laptop com processador Intel i5 de 11ª geração, 8GB RAM, SSD 256GB, ideal para trabalho e estudos."
        />

        <ProdutoCard
          nome="Fone de Ouvido Sony WH-1000XM4"
          preco={1299.99}
          descricao="Fone sem fio premium com cancelamento de ruído ativo, bateria de 30 horas e qualidade de som superior."
        />

        <ProdutoCard
          nome="Smartwatch Apple Watch Series 9"
          preco={2199.0}
          descricao="Relógio inteligente com GPS, monitoramento de saúde avançado e tela sempre ativa."
        />
      </main>
    </div>
  );
}

export default App;
