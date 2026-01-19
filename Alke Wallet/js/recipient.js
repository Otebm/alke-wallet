document.addEventListener("DOMContentLoaded", () => {
    const nameInput = document.getElementById("name");
    const accountInput = document.getElementById("account");
    const saveBtn = document.getElementById("saveRecipient");
    const body = document.getElementById("recipientBody");

    let editIndex = null;

    function render() {
        const recipients = StorageHelper.getRecipients();
        body.innerHTML = "";

        if (!recipients.length) {
            body.innerHTML =
                `<tr><td colspan="3" class="text-center text-muted">Sin destinatarios</td></tr>`;
            return;
        }

        recipients.forEach((r, i) => {
            body.innerHTML += `
                <tr>
                    <td>${r.name}</td>
                    <td>${r.account}</td>
                    <td class="text-end">
                        <button class="btn btn-sm btn-warning me-1" data-edit="${i}">Editar</button>
                        <button class="btn btn-sm btn-danger" data-delete="${i}">Eliminar</button>
                    </td>
                </tr>
            `;
        });
    }

    saveBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const account = accountInput.value.trim();

    if (!name || !account) {
        alert("Datos incompletos");
        return;
    }

    const recipients = StorageHelper.getRecipients();

    // 🔒 VALIDACIÓN: cuenta duplicada
    const alreadyExists = recipients.some(
        (r, index) => r.account === account && index !== editIndex
    );

    if (alreadyExists) {
        alert("⚠️ Este destinatario ya está registrado");
        return;
    }

    if (editIndex !== null) {
        // EDITAR
        recipients[editIndex] = { name, account };
        editIndex = null;
        saveBtn.textContent = "Guardar";
    } else {
        // CREAR
        recipients.push({ name, account });
    }

    StorageHelper.setRecipients(recipients);
    nameInput.value = "";
    accountInput.value = "";
    render();
});


    body.addEventListener("click", (e) => {
        if (e.target.dataset.edit !== undefined) {
            const idx = e.target.dataset.edit;
            const r = StorageHelper.getRecipients()[idx];
            nameInput.value = r.name;
            accountInput.value = r.account;
            editIndex = idx;
            saveBtn.textContent = "Actualizar";
        }

        if (e.target.dataset.delete !== undefined) {
            if (!confirm("¿Eliminar destinatario?")) return;
            const recipients = StorageHelper.getRecipients();
            recipients.splice(e.target.dataset.delete, 1);
            StorageHelper.setRecipients(recipients);
            render();
        }
    });

    render();
});
