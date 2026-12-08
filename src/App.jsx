function App() {
  return (
    <main>
      <section
        style={{
          maxWidth: "var(--container-width)",
          margin: "0 auto",
          padding: "var(--section-padding) 24px",
        }}
      >
        <h1 style={{ fontSize: "40px", marginBottom: "16px" }}>
          Nexa Solution Hub
        </h1>

        <p style={{ maxWidth: "600px", marginBottom: "24px" }}>
          Software solutions, digital marketing, business support, and design
          services for growing businesses.
        </p>

        <button
          style={{
            backgroundColor: "var(--color-primary)",
            color: "var(--color-white)",
            padding: "12px 24px",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Contact us
        </button>
      </section>
    </main>
  );
}

export default App;