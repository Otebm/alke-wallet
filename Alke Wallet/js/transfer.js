document.addEventListener("DOMContentLoaded", () => { 
    const recipientSelect = document.getElementById("recipientSelect");
    const currentBalance = document.getElementById("currentBalance");
    const amount = document.getElementById("amount");
    const btn = document.getElementById("confirmTransfer");
    const show = () => currentBalance.textContent = StorageHelper.getBalance().toLocaleString("es-CL");
    const render = () => { recipientSelect.innerHTML = "<option value=''>Seleccione</option>";
    StorageHelper.getRecipients().forEach((r, i) => { 
        const o = document.createElement("option");
        o.value = i; 
        o.textContent = `${r.name} - ${r.account}`;
        recipientSelect.appendChild(o); }); };
        btn.addEventListener("click", () => {
            const i = recipientSelect.value; const v = parseFloat(amount.value);
            if (i === "") return alert("Seleccione destinatario");
            if (isNaN(v) || v <= 0) return alert("Monto inválido");
            if (v > StorageHelper.getBalance())
                return alert("Saldo insuficiente");
            StorageHelper.setBalance(StorageHelper.getBalance() - v);
            const getTransactions = StorageHelper.getTransactions();
            getTransactions.push({ 
                type: "transferencia",
                amount: v,
                recipient: StorageHelper.getRecipients()[i],
                date: new Date().toISOString() });
                StorageHelper.setTransactions(getTransactions); show();
                recipientSelect.value = ""; 
                amount.value = "";
                alert("Transferencia realizada"); 
            });
            show();
            render(); });