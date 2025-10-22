function GetComplex(arr) {
    for (let i = 0; i < arr.length; i++) {
        let count = 0;
        for (let j = 1; j <= arr[i]; j++) {
            if (arr[i] % j == 0) {
                count++;
            }
        }
        if (count > 2) {
            console.log(arr[i])
        }
    }
}

GetComplex([6, 2, 9, 5, 10, 11, 0, 1, -2])


class Product {
    constructor(name, price, stock) {
        this.name = name,
            this.price = price,
            this.stock = stock
    }
}

let products = [
    new Product("apple", 5, 100),
    new Product("orange", 7, 150),
    new Product("pear", 6, 120)
]

let body = document.body
let table = document.createElement("table")
let tr1 = document.createElement("tr")
table.appendChild(tr1)
body.appendChild(table)
table.setAttribute("border", "5px")
arr = ["Name", "Price", "Stock"]
for (let i = 0; i < arr.length; i++) {
    let th = document.createElement("th")
    th.textContent = arr[i]
    tr1.appendChild(th)
}
for (let i = 0; i < products.length; i++) {
    let tr = document.createElement("tr")
    table.appendChild(tr)
    for (let j in products[i]) {
        let td = document.createElement("td")
        td.textContent = `${products[i][j]}`//internetden arasdirdim. j bir bir propertileri alir,
        // sonra objectin propertisini cagirmaq ucun ".j" ile yox "[j]" ile yaziriq
        tr.appendChild(td)
    }
}

