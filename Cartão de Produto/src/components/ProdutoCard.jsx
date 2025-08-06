// src/components/ProdutoCard.jsx
function ProdutoCard({ nome, preco, descricao }) {
  return (
    <div style={cardStyle}>
      <h3 style={nomeStyle}>{nome}</h3>

      <p style={descricaoStyle}>{descricao}</p>

      <span style={precoStyle}>R$ {preco.toFixed(2)}</span>
    </div>
  );
}

// Estilos
const cardStyle = {
  backgroundColor: "#ffffff",
  border: "1px solid #e0e0e0",
  borderRadius: "12px",
  padding: "24px",
  margin: "16px",
  maxWidth: "320px",
  minHeight: "200px",
  boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
  fontFamily: "system-ui, -apple-system, sans-serif",
  transition: "transform 0.2s ease, box-shadow 0.2s ease",
  cursor: "pointer",
};

const nomeStyle = {
  fontSize: "1.25rem",
  fontWeight: "600",
  color: "#1f2937",
  marginBottom: "12px",
  marginTop: "0",
  lineHeight: "1.3",
};

const descricaoStyle = {
  fontSize: "0.9rem",
  color: "#6b7280",
  marginBottom: "20px",
  lineHeight: "1.5",
  minHeight: "60px",
};

const precoStyle = {
  fontSize: "1.5rem",
  fontWeight: "700",
  color: "#059669",
  display: "block",
};

export default ProdutoCard;
