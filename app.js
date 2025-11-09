function filterTable() {
  const input = document.getElementById("searchInput");
  const filter = input.value.toLowerCase();
  const table = document.getElementById("cityTable");
  const rows = table.getElementsByTagName("tr");

  for (let i = 1; i < rows.length; i++) { 
    const cell = rows[i].getElementsByTagName("td")[0];
    if (cell) {
      const text = cell.textContent || cell.innerText;
      rows[i].style.display = text.toLowerCase().includes(filter) ? "" : "none";
    }
  }
}
