const BASE_URL ="https://fakestoreapi.com/products";

/**
 * GET - Ler todos os produtos
 *@returns {Promise<Array>} Lista de produtos
 */

 export async function getProducts() {
    try{
        const response = await fetch(BASE_URL);
        if (!response.ok) {
            throw new Error("Erro ao buscar produtos");
        } 
        const data = await response.json();
            return data;

    }catch (error) {
        console.error("Erro em getProducts:", error);
        return [];
    }
}

/**
 * get - ler um produto pelo id
 * @param {number} id - ID do produto
 * @returns {Promise<Object>} Produto
 */

export async function getProductById(id) {
    try{
        const response = await fetch(`${BASE_URL}/${id}`);
        if(!response.ok){
            throw new Error("Erro ao buscar produto");
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Erro em getProductById:", error);
        return null;
    }
}


/**
 * POST - criar um novo produto
 * @param {Object} product - Dados do produto
 * @return {Promise<Object>} - Produto criado
 */

export async function createProduct(product) {
    try{
        const response = await fetch (BASE_URL, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(product),
        });
        if (!response.ok) {
            throw new Error("Erro ao criar produto");
        } 
        const data = await response.json();
            return data;
    } catch (error) {
        console.error("Erro em createProduct:", error);
        return null;
    }
}


/**
 * PUT - atualizar um produto existente
 * @param {number} id - ID do produto
 * @param {Object} product - Dados atualizados do produto
 * @returns {Promise<Object>} - Produto atualizado
 */

export async function updateProduct(id, product) {
    try{
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: "PUT",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(product),
        });
        if (!response.ok) {
            throw new Error("Erro ao atualizar produto");
        }
        const data = await response.json();
            return data;
    } catch (error){
        console.error("Erro em updateProduct:", error);
        return null;
    }
}

/**
 * DELETE - excluir um produto
 * @param {number} id - ID do produto
 * @returns {Promise<boolean>} - Sucesso ou falha, true se excluido falso contrário
 */

export async function deleteProducts(id){
    try{
        const response = await fetch(`${BASE_URL}/${id}`, {
            method: "DELETE",
        });
        if (!response.ok) 
            throw new Error("Erro ao excluir produto");

        return true;
    } catch (error) {
        console.error("Erro em deleteProduct:", error);
        return false;
    };
};