export default function Hero({ title, subtitle }) {
  return (
    <section
      style={{
        textAlign: "center",
        padding: "60px 20px",
        marginBottom: "30px",
      }}
    >
      <h1
        style={{
          color: "#ffffff",
          fontSize: "clamp(36px, 8vw, 64px)",
          fontWeight: "700",
          marginBottom: "25px",
        }}
      >
        {title}
      </h1>

      {subtitle && (
        <p
          style={{
            color: "#cfcfcf",
            fontSize: "clamp(18px, 3vw, 22px)",
            lineHeight: "38px",
            maxWidth: "850px",
            margin: "0 auto",
          }}
        >
          {subtitle}
        </p>
      )}
    </section>
  );
}