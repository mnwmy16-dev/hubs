                  <button type="button" onClick={applyCroppedPhoto} style={{ padding: "10px", borderRadius: "12px", border: "none", background: "linear-gradient(90deg, #9333ea, #c026d3)", color: "#fff", fontSize: "13px", fontWeight: "bold", cursor: "pointer" }}>
                    قص وحفظ الصورة ✓
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      `;
  p = p.slice(0, oldModalStart) + newSquaresModal + p.slice(oldModalEnd);
}

fs.writeFileSync("src/ProfileScreen.jsx", p);
console.log("SQUARES_AND_CROP_OK");
