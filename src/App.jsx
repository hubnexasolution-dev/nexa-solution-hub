import { useTranslation } from "./context/LanguageContext.jsx";

function App() {
  const { language, setLanguage, t } = useTranslation();

  return (
    <main
      style={{
        maxWidth: "var(--container-width)",
        margin: "0 auto",
        padding: "var(--section-padding) 24px",
      }}
    >
      <p
        style={{
          color: "var(--color-primary)",
          fontWeight: 600,
          marginBottom: "12px",
        }}
      >
        {t("hero.eyebrow")}
      </p>

      <h1
        style={{
          fontSize: "40px",
          marginBottom: "16px",
        }}
      >
        {t("hero.title")}
      </h1>

      <p
        style={{
          maxWidth: "600px",
          marginBottom: "24px",
        }}
      >
        {t("hero.description")}
      </p>

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <button
          type="button"
          onClick={() => setLanguage("en")}
          style={{
            backgroundColor: language === "en" ? "var(--color-primary)" : "var(--color-white)",
            color: language === "en" ? "var(--color-white)" : "var(--color-text)",
            border: "1px solid var(--color-border)",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          EN
        </button>

        <button
          type="button"
          onClick={() => setLanguage("fr")}
          style={{
            backgroundColor: language === "fr" ? "var(--color-primary)" : "var(--color-white)",
            color: language === "fr" ? "var(--color-white)" : "var(--color-text)",
            border: "1px solid var(--color-border)",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          FR
        </button>

        <button
          type="button"
          onClick={() => setLanguage("rw")}
          style={{
            backgroundColor: language === "rw" ? "var(--color-primary)" : "var(--color-white)",
            color: language === "rw" ? "var(--color-white)" : "var(--color-text)",
            border: "1px solid var(--color-border)",
            padding: "10px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          RW
        </button>
      </div>
    </main>
  );
}

export default App;