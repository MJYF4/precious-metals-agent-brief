(function () {
  const source = document.getElementById("brief-json");
  const pre = document.getElementById("json-view");
  const button = document.getElementById("copy-json");
  if (!source || !pre) return;

  let text = source.textContent.trim();
  try {
    text = JSON.stringify(JSON.parse(text), null, 2);
  } catch (err) {
    text = source.textContent.trim();
  }
  pre.textContent = text;

  if (!button) return;
  button.addEventListener("click", async function () {
    const original = button.textContent;
    try {
      await navigator.clipboard.writeText(text);
      button.textContent = "Copied";
    } catch (err) {
      const range = document.createRange();
      range.selectNodeContents(pre);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = "Select to copy";
    }
    window.setTimeout(function () {
      button.textContent = original;
    }, 1600);
  });
})();
