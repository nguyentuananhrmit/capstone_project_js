class apiService {
    getListProductApi() {
        const promise = axios({
            url: "https://68ee46dcdf2025af780310cd.mockapi.io/api/phone",
            method: "GET",
        })
        return promise
    }

    deleteProductApi(id) {
        const promise = axios({
            url: `https://68ee46dcdf2025af780310cd.mockapi.io/api/phone/${id}`,
            method: "DELETE"

        })

        return promise
    }

    addproductApi(product){
         const promise = axios({
            url: "https://68ee46dcdf2025af780310cd.mockapi.io/api/phone",
            method: "POST",
            data: product
        })
        return promise
    }


       getProductApi(id) {
        const promise = axios({
            url: `https://68ee46dcdf2025af780310cd.mockapi.io/api/phone/${id}`,
            method: "GET",
            // headers: { "Cache-Control": "no-cache" }

        })

        return promise
    }

    updateProductApi(product){
          const promise = axios({
            url: `https://68ee46dcdf2025af780310cd.mockapi.io/api/phone/${product.id}`,
            method: "PUT",
            data: product

        })

        return promise
    }
}
export default apiService