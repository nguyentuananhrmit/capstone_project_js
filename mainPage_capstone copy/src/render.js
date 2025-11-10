let listProduct=[]
function getAllProducts() {
    const promise = axios({
        url: "https://68ee46dcdf2025af780310cd.mockapi.io/api/phone",
        method: "GET"
    })
    promise
        .then(function (res) {
            // console.log(res.data)
            renderAllProduct(res.data)
            listProduct=res.data
        })
        .catch(function (error) {
            console.log(error)
        })
}
getAllProducts();

function renderAllProduct(data) {
    let contentHTML = ""
    for (let i = 0; i<data.length; i++) {
        const product = data[i];
        contentHTML += `
        <div class="item">
                <img src="${product.img}" alt="Hình sản phẩm">

                <div class="name">${product.name}</div>

                <div class="des">
                    <li>Màn hình: ${product.screen}</li>
                    <li>Camera sau: ${product.backCamera}</li>
                    <li>Camera trước: ${product.frontCamera}</li>
                </div>

                <div class="bottom__card">
                    <div class="price">${product.price}</div>

                    <!-- Giữ nguyên onclick để tăng số lượng giỏ hàng -->
                    <div class="btn__add__cart" onclick="quanlityOnCart()" data-id="${product.id}">
                        Add to cart
                    </div>
                </div>
            </div>

       `
    }
    document.getElementById("list__phone").innerHTML=contentHTML
}

// CHỨC NĂNG HIỆN THỊ SỐ LƯƠNG TRÊN ICON CART

function quanlityOnCart(){
    const count= document.getElementById("count")
    const number= Number(count.innerHTML);
    count.innerHTML=number+1

}
window.quanlityOnCart=quanlityOnCart;


// kiểm tra sản phẩm đã đươc click hay chưa?
document.addEventListener("click",function(event){
    const productExpressed= event.target;
    if(productExpressed.classList.contains("btn__add__cart")){
        const idProduct= productExpressed.getAttribute("data-id")
        // console.log(idProduct)

        const selectedProduct= listProduct;
        console.log(selectedProduct)

    }
})