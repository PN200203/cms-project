"use client";

export default function BlockEditor({ blocks, setBlocks }) {
  const addBlock = (type) => {
    let newBlock = {};

    switch (type) {
      case "heading":
        newBlock = {
          type: "heading",
          data: {
            text: "",
          },
        };
        break;

      case "paragraph":
        newBlock = {
          type: "paragraph",
          data: {
            text: "",
          },
        };
        break;

      case "list":
        newBlock = {
          type: "list",
          data: {
            items: [""],
          },
        };
        break;

      case "table":
        newBlock = {
          type: "table",
          data: {
            rows: [
              ["Feature", "Benefit"],
              ["", ""],
            ],
          },
        };
        break;

      default:
        return;
    }

    setBlocks([...blocks, newBlock]);
  };

  const updateHeading = (index, value) => {
    const temp = [...blocks];
    temp[index].data.text = value;
    setBlocks(temp);
  };

  const updateParagraph = (index, value) => {
    const temp = [...blocks];
    temp[index].data.text = value;
    setBlocks(temp);
  };

  const updateList = (blockIndex, itemIndex, value) => {
    const temp = [...blocks];
    temp[blockIndex].data.items[itemIndex] = value;
    setBlocks(temp);
  };

  const addListItem = (blockIndex) => {
    const temp = [...blocks];
    temp[blockIndex].data.items.push("");
    setBlocks(temp);
  };

  const removeListItem = (blockIndex, itemIndex) => {
    const temp = [...blocks];

    temp[blockIndex].data.items.splice(itemIndex, 1);

    if (temp[blockIndex].data.items.length === 0) {
      temp[blockIndex].data.items.push("");
    }

    setBlocks(temp);
  };

  const updateTable = (blockIndex, rowIndex, colIndex, value) => {
    const temp = [...blocks];
    temp[blockIndex].data.rows[rowIndex][colIndex] = value;
    setBlocks(temp);
  };

  const addTableRow = (blockIndex) => {
    const temp = [...blocks];

    const cols = temp[blockIndex].data.rows[0].length;

    temp[blockIndex].data.rows.push(
      new Array(cols).fill("")
    );

    setBlocks(temp);
  };

  const removeTableRow = (blockIndex, rowIndex) => {
    const temp = [...blocks];

    if (rowIndex === 0) return;

    temp[blockIndex].data.rows.splice(rowIndex, 1);

    setBlocks(temp);
  };

  return (
    <div
      style={{
        marginTop: "30px",
      }}
    >
      <h3
        style={{
          color: "#ffffff",
          marginBottom: "20px",
          fontSize: "24px",
        }}
      >
        Content Blocks
      </h3>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "30px",
        }}
      >
        <button
          type="button"
          onClick={() => addBlock("heading")}
          style={{
            background: "#2563eb",
            color: "#fff",
            padding: "10px 18px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          + Heading
        </button>

        <button
          type="button"
          onClick={() => addBlock("paragraph")}
          style={{
            background: "#2563eb",
            color: "#fff",
            padding: "10px 18px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          + Paragraph
        </button>

        <button
          type="button"
          onClick={() => addBlock("list")}
          style={{
            background: "#2563eb",
            color: "#fff",
            padding: "10px 18px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          + List
        </button>

        <button
          type="button"
          onClick={() => addBlock("table")}
          style={{
            background: "#2563eb",
            color: "#fff",
            padding: "10px 18px",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          + Table
        </button>
      </div>

      {blocks.map((block, index) => (
        <div
          key={index}
          style={{
            background: "#111827",
            border: "1px solid #374151",
            borderRadius: "10px",
            padding: "20px",
            marginBottom: "25px",
          }}
        >
          <h4
            style={{
              color: "#60a5fa",
              marginBottom: "15px",
              fontSize: "20px",
              fontWeight: "700",
            }}
          >
            {block.type.toUpperCase()}
          </h4>
                    {/* Heading */}
          {block.type === "heading" && (
            <input
              type="text"
              placeholder="Heading"
              value={block.data.text}
              onChange={(e) => updateHeading(index, e.target.value)}
              style={{
                width: "100%",
                padding: "14px",
                background: "#1f2937",
                color: "#ffffff",
                border: "1px solid #4b5563",
                borderRadius: "8px",
                fontSize: "17px",
                outline: "none",
              }}
            />
          )}

          {/* Paragraph */}
          {block.type === "paragraph" && (
            <textarea
              rows={6}
              placeholder="Paragraph"
              value={block.data.text}
              onChange={(e) => updateParagraph(index, e.target.value)}
              style={{
                width: "100%",
                padding: "14px",
                background: "#1f2937",
                color: "#ffffff",
                border: "1px solid #4b5563",
                borderRadius: "8px",
                fontSize: "16px",
                resize: "vertical",
                outline: "none",
              }}
            />
          )}

          {/* List */}
          {block.type === "list" && (
            <>
              {block.data.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginBottom: "10px",
                  }}
                >
                  <input
                    type="text"
                    placeholder={`List Item ${itemIndex + 1}`}
                    value={item}
                    onChange={(e) =>
                      updateList(index, itemIndex, e.target.value)
                    }
                    style={{
                      flex: 1,
                      padding: "12px",
                      background: "#1f2937",
                      color: "#ffffff",
                      border: "1px solid #4b5563",
                      borderRadius: "8px",
                      fontSize: "16px",
                    }}
                  />

                  <button
                    type="button"
                    onClick={() => removeListItem(index, itemIndex)}
                    style={{
                      background: "#dc2626",
                      color: "#fff",
                      border: "none",
                      borderRadius: "6px",
                      padding: "10px 14px",
                      cursor: "pointer",
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={() => addListItem(index)}
                style={{
                  marginTop: "10px",
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  padding: "10px 18px",
                  cursor: "pointer",
                }}
              >
                + Add List Item
              </button>
            </>
          )}

          {/* Table */}
          {block.type === "table" && (
            <>
              {block.data.rows.map((row, rowIndex) => (
                <div
                  key={rowIndex}
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginBottom: "10px",
                  }}
                >
                  {row.map((cell, colIndex) => (
                    <input
                      key={colIndex}
                      type="text"
                      value={cell}
                      onChange={(e) =>
                        updateTable(
                          index,
                          rowIndex,
                          colIndex,
                          e.target.value
                        )
                      }
                      style={{
                        flex: 1,
                        padding: "12px",
                        background: "#1f2937",
                        color: "#ffffff",
                        border: "1px solid #4b5563",
                        borderRadius: "8px",
                        fontSize: "16px",
                      }}
                    />
                  ))}

                  {rowIndex > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        removeTableRow(index, rowIndex)
                      }
                      style={{
                        background: "#dc2626",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        padding: "10px 14px",
                        cursor: "pointer",
                      }}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}

              <button
                type="button"
                onClick={() => addTableRow(index)}
                style={{
                  marginTop: "10px",
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  borderRadius: "6px",
                  padding: "10px 18px",
                  cursor: "pointer",
                }}
              >
                + Add Table Row
              </button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}