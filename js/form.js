
async function fillProducts() {
    const select = document.getElementById("vendor_code")

    let responce = await fetch("data/catalog.json")
    let content = await responce.json()

    select.innerHTML = content.map(p => `
        <option value="${p.vendor_code}">${p.title} — ${p.price} €</option>
    `).join("")
}

fillProducts()
