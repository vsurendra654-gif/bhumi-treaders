let taxableTotal = 0;
let gstTotal = 0;

// Auto-Date
document.getElementById('date').innerText = new Date().toLocaleDateString();

// Auto Invoice Number Logic (Saves in your browser)
let currentInv = localStorage.getItem('bt_invoice_no') || 101;
document.getElementById('invNum').innerText = "BT/" + currentInv;

function addItem() {
    const name = document.getElementById('itemName').value;
    const hsn = document.getElementById('hsnCode').value;
    const qty = parseFloat(document.getElementById('qty').value);
    const rate = parseFloat(document.getElementById('rate').value);
    const gstPercent = parseFloat(document.getElementById('gstRate').value);

    if (!name || isNaN(qty) || isNaN(rate)) {
        alert("Kripya Item, Qty aur Rate sahi se bharein!");
        return;
    }

    const itemTotal = qty * rate;
    const itemGst = itemTotal * (gstPercent / 100);
    
    taxableTotal += itemTotal;
    gstTotal += itemGst;

    const tableBody = document.getElementById('billBody');
    const row = `<tr>
        <td>${name}</td>
        <td>${hsn || '-'}</td>
        <td>${qty}</td>
        <td>${rate.toFixed(2)}</td>
        <td>${itemTotal.toFixed(2)}</td>
    </tr>`;
    
    tableBody.innerHTML += row;
    updateDisplay();

    // Reset Inputs
    document.getElementById('itemName').value = '';
    document.getElementById('hsnCode').value = '';
    document.getElementById('qty').value = '';
    document.getElementById('rate').value = '';
    document.getElementById('itemName').focus();
}

function updateDisplay() {
    document.getElementById('taxableValue').innerText = taxableTotal.toFixed(2);
    document.getElementById('gstAmount').innerText = gstTotal.toFixed(2);
    document.getElementById('grandTotal').innerText = (taxableTotal + gstTotal).toFixed(2);
}

// Print hone ke baad invoice number badlane ke liye
window.onafterprint = function() {
    let nextInv = parseInt(currentInv) + 1;
    localStorage.setItem('bt_invoice_no', nextInv);
    alert("Bill Saved! Next Invoice No will be: BT/" + nextInv);
    location.reload(); 
};