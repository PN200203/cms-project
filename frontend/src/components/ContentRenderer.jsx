export default function ContentRenderer({ blocks = [] }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          // ==========================
          // Heading
          // ==========================
          case "heading":
            return (
              <h2
                key={index}
                style={{
                  fontSize: "clamp(28px,5vw,42px)",
                  fontWeight: "700",
                  color: "#ffffff",
                  marginTop: "60px",
                  marginBottom: "30px",
                  letterSpacing: "0.5px",
                  lineHeight: "1.3",
                }}
              >
                {block.data?.text}
              </h2>
            );

          // ==========================
          // Paragraph
          // ==========================
          case "paragraph":
            return (
              <p
                key={index}
                style={{
                  fontSize: "clamp(18px,2.8vw,22px)",
                    lineHeight: "1.8",
                  color: "#f5f5f5",
                  marginBottom: "45px",
                  maxWidth: "900px",
                }}
              >
                {block.data?.text}
              </p>
            );

          // ==========================
          // List
          // ==========================
          case "list":
            return (
              <ul
                key={index}
                style={{
                  listStyleType: "disc",
                  listStylePosition: "outside",
                  paddingLeft: "35px",
                  marginTop: "20px",
                  marginBottom: "50px",
                  color: "#ffffff",
                  fontSize: "clamp(18px,2.8vw,22px)",
                lineHeight: "2",
                }}
              >
                {(block.data?.items || []).map((item, i) => (
                  <li
                    key={i}
                    style={{
                      marginBottom: "10px",
                    }}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            );

          // ==========================
          // Table
          // ==========================
          case "table":
            return (
              <div
                key={index}
                style={{
                  overflowX: "auto",
                  marginTop: "50px",
                  marginBottom: "60px",
                }}
              >
                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse",
                    border: "1px solid #444",
                    borderRadius: "8px",
                    overflow: "hidden",
                  }}
                >
                  <tbody>
                    {(block.data?.rows || []).map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) => (
                          <td
                            key={c}
                            style={{
                              border: "1px solid #444",
                              padding: "18px",
                              fontSize: "19px",
                              color: "#ffffff",
                              backgroundColor:
                                r === 0 ? "#1f2937" : "#111827",
                              fontWeight: r === 0 ? "700" : "400",
                            }}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          // ==========================
          // Unsupported Block
          // ==========================
          default:
            return (
              <p
                key={index}
                style={{
                  color: "#ff4d4f",
                  fontWeight: "600",
                  fontSize: "18px",
                }}
              >
                Unsupported block type: {block.type}
              </p>
            );
        }
      })}
    </>
  );
}