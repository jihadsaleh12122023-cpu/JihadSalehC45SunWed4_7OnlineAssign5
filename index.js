const express = require("express")
const mysql = require("mysql2")
const app = express()

const db = mysql.createConnection({
    host: "localhost",
    database: "Assign_5",
    user: "root",
    password:"root"
})
//1-creation of Products Table
// db.query(`CREATE table products(
// productID int(20) AUTO_INCREMENT PRIMARY KEY,
// productName varchar(200) not null,
// price decimal(10,5) not null ,
// stockQuantity int(20) not null,
// SupplierID INT(20) NOT NULL,
// FOREIGN KEY (SupplierID) REFERENCES suppliers(SupplierID)
// );`, (err, result) => {
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("products table created");
        
//     }
// })
//creation of Suppliers Table
// db.query(`CREATE table suppliers(
// supplierID int(20) AUTO_INCREMENT PRIMARY KEY,
// supplierName varchar(200) not null,
// ContactNumber text(15) not null
// );`, (err,result) => {
//     if (err) {
//        console.log(err);
//     }
//     else {
//         console.log("supplies table created");
        
//     }
// })
//creation of Sales Table
// db.query( `CREATE table sales(
// salesID int(20) AUTO_INCREMENT PRIMARY KEY,
// quantitySold int(20) not null,
// salesDate date not null,
// productID INT NOT NULL,
// FOREIGN KEY (productID) REFERENCES products(productID)
// );`,(err,result) => {
//     if (err) {
//        console.log(err);
//     }
//     else {
//         console.log("sales table created");
//     }
// })

//2-add column
// db.query(`ALTER TABLE products add COLUMN category varchar(20)`, (err) => {
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("column added");
        
//     }
// })

//3-remove column
// db.query(`ALTER TABLE products drop COLUMN category `, (err) => {
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("column removed");
        
//     }
// })

//4-change
// db.query(`ALTER TABLE suppliers MODIFY ContactNumber varchar(15)`
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("column modified");
        
//     }
// }
// )

//5-add not null
// db.query(`ALTER TABLE products MODIFY productName varchar(200) not null`
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("column modified");
        
//     }
// }
// )

//6-basic inserts
//a..........
// db.query(`INSERT INTO suppliers (supplierName, ContactNumber)
// VALUES ('Fresh Foods', '01001234567')`
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("supplier added");
        
//     }
// }
// )
//b...........
// db.query(`INSERT INTO products (productName, price,stockQuantity,SupplierID)
// VALUES ('Milk', '15.00','50','1'),('Bread', '10.00','30','1'),('Egg', '20.00','40','1')`
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("products added");
        
//     }
// }
// )

//c...........
// db.query(`INSERT INTO sales (productID, quantitySold,salesDate)
// VALUES ('16', '2',CURRENT_DATE)`
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("sales rec added");
        
//     }
// }
// )


//7-update
// db.query(`UPDATE products SET price = 25.00 where productName = "Bread" `
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("price updates");
        
//     }
// }
// )

//8-delete
// db.query(`delete from products where productName="Egg" `
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("product deleted");
        
//     }
// }
// )

//9-retrieve
// db.query(`select quantitySold from sales `
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("done");
        
//     }
// }
// )

//10.......
// db.query(`select max(stockQuantity)from products `
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("done");
        
//     }
// }
// )

//11................
// db.query(`SELECT supplierName FROM suppliers WHERE supplierName LIKE 'f%'; `
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("done");
        
//     }
// }
// )

//12................
// db.query(`SELECT p.* FROM products p LEFT JOIN sales s ON p.ProductID = s.ProductID WHERE s.ProductID IS NULL; `
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("done");
        
//     }
// }
// )
    

//13.................
// db.query(`SELECT p.ProductName, s.SalesDate FROM sales s JOIN products p ON s.ProductID = p.ProductID; `
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("done");
        
//     }
// }
// )
    
//14................
// db.query(`CREATE USER 'store_manager'@'localhost' IDENTIFIED BY 'secure_password';`
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("done");
        
//     }
// }
// )
// db.query(`GRANT SELECT, INSERT ,UPDATE ON Assign_5.* TO 'store_manager'@'localhost'; `
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("done");
        
//     }
// }
// )
//15........................
// db.query(`GRANT DELETE ON Assign_5.sales TO 'store_manager'@'localhost'; `
//     , (err)=>{
//     if (err) {
//         console.log(err);
//     }
//     else {
//         console.log("done");
        
//     }
// }
// )   
    

app.listen(3000,() => {
    console.log("Server is ON");
    
})

