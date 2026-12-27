const CANONICAL =
  "Monday planning. Jo will send the revised menu on Thursday. We still need a room. Sam suggested Friday for the tasting. No date agreed. Jo will send the revised menu on Thursday.";
const HESITANT =
  "Monday planning. Jo might send the revised menu on Thursday. We still need a room. Sam suggested Friday for the tasting. No date agreed. Jo might send the revised menu on Thursday.";

const enc = new TextEncoder();
const dec = new TextDecoder();

async function loadBloodBoard() {
  const res = await fetch("./tasting-board.wasm");
  const bytes = await res.arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes, {});
  const e = instance.exports;
  if (e.__wasm_call_ctors) e.__wasm_call_ctors();

  return function renderHtml(text, unassignedOnly = false) {
    const src = enc.encode(text);
    const inPtr = e.blood_alloc(Math.max(1, src.length), 16) >>> 0;
    if (src.length) new Uint8Array(e.memory.buffer, inPtr, src.length).set(src);

    let cap = 8192;
    let outPtr = e.blood_alloc(cap, 16) >>> 0;
    let n = e.board_render_html(inPtr, src.length, unassignedOnly ? 1 : 0, outPtr, cap);
    if (n < -1) {
      e.blood_free(outPtr, cap);
      cap = -n + 16;
      outPtr = e.blood_alloc(cap, 16) >>> 0;
      n = e.board_render_html(inPtr, src.length, unassignedOnly ? 1 : 0, outPtr, cap);
    }
    const html = n >= 0 ? dec.decode(new Uint8Array(e.memory.buffer, outPtr, n)) : "";
    e.blood_free(inPtr, Math.max(1, src.length));
    e.blood_free(outPtr, cap);
    return html;
  };
}

const boardEl = document.getElementById("board");
const notesEl = document.getElementById("notes");

// Parallel-agent lab target: add an "Unassigned only" checkbox that filters by
// [data-field="owner"][data-unknown="true"] (or passes unassignedOnly = true into Blood Wasm).
loadBloodBoard()
  .then((renderHtml) => {
    const update = () => {
      boardEl.innerHTML = renderHtml(notesEl.value, false);
    };
    notesEl.addEventListener("input", update);
    document.getElementById("preset-canonical").addEventListener("click", () => {
      notesEl.value = CANONICAL;
      update();
    });
    document.getElementById("preset-hesitant").addEventListener("click", () => {
      notesEl.value = HESITANT;
      update();
    });
    update();
  })
  .catch((err) => {
    boardEl.textContent = "Could not load Blood WebAssembly engine: " + err.message;
  });
