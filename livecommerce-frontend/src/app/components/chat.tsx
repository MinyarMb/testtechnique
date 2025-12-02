export default function Chat() {
  return (
    <div style={{
      background: "white",
      borderRadius: "12px",
      padding: "15px",
      border: "1px solid #ddd",
      height: "100%",
      display: "flex",
      flexDirection: "column"
    }}>
      <h3 style={{ marginBottom: "10px", fontWeight: "600" }}>Chat en direct</h3>

      <div style={{
        flex: 1,
        overflowY: "auto",
        marginBottom: "10px",
        paddingRight: "5px"
      }}>
        <div style={{ background: "#eee", padding: "8px", borderRadius: "8px", marginBottom: "8px" }}>
          Bonjour !
        </div>

        <div style={{
          background: "#d8e5ff",
          padding: "8px",
          borderRadius: "8px",
          marginLeft: "auto",
          width: "fit-content"
        }}>
          Est-ce disponible ?
        </div>
      </div>

      <div style={{ display: "flex", gap: "8px" }}>
        <input
          placeholder="Message..."
          style={{
            flex: 1,
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc"
          }}
        />
        <button className="btn-primary">Envoyer</button>
      </div>
    </div>
  );
}
