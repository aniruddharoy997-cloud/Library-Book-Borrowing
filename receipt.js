let name = localStorage.getItem("studentName");
let books = JSON.parse(localStorage.getItem("books"));

let receipt = document.getElementById("receipt");

let deposit = books.length * 200;

receipt.innerHTML = `
    Name: ${name} <br>
    Books: <br>
    ${books.join("<br>")} <br>
    Total Deposit: ${deposit} Taka
`;

function goBack() {
    window.location.href = "index.html";
}