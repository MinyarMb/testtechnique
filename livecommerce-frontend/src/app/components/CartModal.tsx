export default function CartModal({ open, items, onClose }: any) {
  if (!open) return null;

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center"
    }}>
      <div style={{
        background: "white",
        width: "380px",
        padding: "20px",
        borderRadius: "12px"
      }}>
        <h2 style={{ fontSize: "22px", fontWeight: "600", marginBottom: "12px" }}>
          Panier
        </h2>

        <div style={{ maxHeight: "200px", overflowY: "auto", marginBottom: "15px" }}>
          {items.map((p: any, i: number) => (
            <div key={i} style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "8px 0",
              borderBottom: "1px solid #eee"
            }}>
              <span>{p.name}</span>
              <span>${p.price}</span>
            </div>
          ))}
        </div>

        <button className="btn-primary">Confirmer</button>
        <button onClick={onClose} style={{
          marginTop: "10px",
          width: "100%",
          background: "none",
          border: "none",
          color: "gray",
          cursor: "pointer"
        }}>
          Fermer
        </button>
      </div>
    </div>
  );
}
