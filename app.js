// ১. সংখ্যাকে কথায় রূপান্তর (Number to Words)
function numberToWords(amount) {
    const words = new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'BDT',
    }).format(amount);
    
    // নোট: আপনি চাইলে এখানে বড় কোনো 'converter' ফাংশনও ব্যবহার করতে পারেন।
    // আপাতত এটি সহজ রাখতে বাংলায় বা ইংরেজিতে ম্যানুয়ালি লেখা যায়।
    return amount.toLocaleString('en-IN') + " Taka Only"; 
}

// ২. রো যোগ এবং ক্যালকুলেশন
window.addRow = function() {
    const table = document.getElementById('item-list');
    const row = table.insertRow();
    row.innerHTML = `
        <td><input type="text" class="p-name" placeholder="Item details"></td>
        <td><input type="number" class="p-qty" value="1" oninput="updateRowTotal(this)"></td>
        <td><input type="number" class="p-price" value="0" oninput="updateRowTotal(this)"></td>
        <td class="row-total">0.00</td>
        <td class="no-print"><button class="delete-btn" onclick="removeRow(this)">Delete</button></td>
    `;
};

window.updateRowTotal = function(el) {
    const row = el.parentElement.parentElement;
    const qty = row.querySelector('.p-qty').value || 0;
    const price = row.querySelector('.p-price').value || 0;
    const total = qty * price;
    row.querySelector('.row-total').innerText = total.toFixed(2);
    calculateSubTotal();
};

window.calculateSubTotal = function() {
    let totals = document.querySelectorAll('.row-total');
    let subTotal = Array.from(totals).reduce((sum, el) => sum + parseFloat(el.innerText), 0);
    document.getElementById('sub-total').innerText = subTotal.toFixed(2);
    calculateGrandTotal();
};

window.calculateGrandTotal = function() {
    const subTotal = parseFloat(document.getElementById('sub-total').innerText);
    const vatPercent = parseFloat(document.getElementById('vat-select').value);
    const grandTotal = subTotal + (subTotal * vatPercent / 100);
    
    document.getElementById('grand-total').innerText = grandTotal.toFixed(2);
    document.getElementById('inward-text').innerText = numberToWords(grandTotal);
};