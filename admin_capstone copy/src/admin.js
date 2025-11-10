import apiService from "../service/apiService.js"

import Product from "../models/product.js";
const api = new apiService()

const getEL = (id) => {
    return document.getElementById(id);
}
function getAllListProduct() {
    const promise = api.getListProductApi()

    promise
        .then((rs) => {
            // console.log(rs.data)
            renderAllProducts(rs.data)
        })
        .catch((error) => {
            console.log(error)
        })
}
getAllListProduct();


function renderAllProducts(data) {
    let contentHTML = "";
    for (let i = 0; i < data.length; i++) {
        const product = data[i];
        contentHTML += `
    <tr>
    <td>${i + 1}</td>
    <td>${product.name}</td>
    <td>${product.price}</td>
    <td>
    <img src="${product.img}" alt="" width="50">
    </td>
    <td>${product.desc}</td>
    <td>
    <button onclick="handleDeleteProduct(${product.id})" class="btn btn-danger">Delete</button>

    <button onclick="handleEditProduct(${product.id})" class="btn btn-success" data-toggle="modal"
                data-target="#myModal">Edit</button>
</td>
</tr>
    `

    }
    document.getElementById("tblDanhSachSP").innerHTML = contentHTML

}

const handleDeleteProduct = (id) => {
    // console.log(id)
    const promise = api.deleteProductApi(id);


    promise
        .then((rs) => {
            console.log(rs)
            //reload sau khi xoa
            getAllListProduct()
        })
        .catch((error) => {
            console.log(error)
        })



}
window.handleDeleteProduct = handleDeleteProduct


// resolve UI for Add Product

getEL("btnThemSP").onclick = () => {
    document.getElementsByClassName("modal-title")[0].innerHTML = "Add Product"

    const btnAddProduct = `<button class="btn btn-primary" onclick="handleAddProduct()">Add Product</button>`


    document.getElementsByClassName("modal-footer")[0].innerHTML = btnAddProduct



}

const handleAddProduct = () => {
    const name = getEL("TenSP").value
    const price = getEL("GiaSP").value
    const img = getEL("HinhSP").value
    const desc = getEL("Mota").value

    const product = new Product("", name, price, img, desc)
    // console.log(product)

    const promise = api.addproductApi(product)
    promise
        .then((rs) => {
            console.log(rs)
            getAllListProduct()
            document.getElementsByClassName("close")[0].click()
        })
        .catch((error) => {
            console.log(error)
        })

}


window.handleAddProduct = handleAddProduct

const handleEditProduct=(id)=>{

    document.getElementsByClassName("modal-title")[0].innerHTML="Edit Product"

      const btnUpdateProduct = `<button class="btn btn-infor" onclick="handleUpdateProduct(${id})">Update</button>`


    document.getElementsByClassName("modal-footer")[0].innerHTML = btnUpdateProduct

    const promise = api.getProductApi(id)

     promise
        .then((rs) => {
            const product= rs.data
            // console.log(product)
            // Dom lai ra the input de lay gia tri
             getEL("TenSP").value= product.name
             getEL("GiaSP").value= product.price
             getEL("HinhSP").value= product.img
             getEL("Mota").value= product.desc
           
        })
        .catch((error) => {
            console.log(error)
        })

}
window.handleEditProduct=handleEditProduct;


const handleUpdateProduct=(id)=>{
// console.log(id )
  const name = getEL("TenSP").value
    const price = getEL("GiaSP").value
    const img = getEL("HinhSP").value
    const desc = getEL("Mota").value
const product = new Product(id,name, price, img,desc)

const promise = api.updateProductApi(product)

     promise
        .then((rs) => {
            const product= rs.data
            console.log(product)
            getAllListProduct()
             document.getElementsByClassName("close")[0].click()
          
           
        })
        .catch((error) => {
            console.log(error)
        })

}
window.handleUpdateProduct= handleUpdateProduct