document.addEventListener("DOMContentLoaded", () => {
    const b = document.getElementById("currentBalance");
    const h = document.getElementById("historyBody");
    const show = () => b.textContent = StorageHelper.getBalance().toLocaleString("es-CL");
    const render = () => {
        h.innerHTML = "";
        const t = StorageHelper.getTransactions();
        if (!t.length) return h.innerHTML = "<tr><td colspan='4'>Sin movimientos</td></tr>";
        t.forEach(x => {
            h.innerHTML += `<tr><td>${x.type}</td><td>$${x.amount.toLocaleString("es-CL")}</td><td>
    ${x.recipient ? x.recipient.name : "-"}</td><td>${new Date(x.date).
                    toLocaleString("es-CL")}</td></tr>`;
        });
    }; show();
    render();
});