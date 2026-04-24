const ProductService = {
  getProducts: () => {
    return $.get(API_URL + "products");
  },
  createProduct: (productData) => {
    return $.ajax({
      url: API_URL + "products",
      method: "POST",
      contentType: "application/json",
      data: JSON.stringify(productData),
    });
  },
  getProductById: (id) => {
    return $.get(API_URL + "products/" + id);
  },
  updateProduct: (id, productData) => {
    return $.ajax({
      url: API_URL + "products/" + id,
      method: "PUT",
      contentType: "application/json",
      data: JSON.stringify(productData),
    });
  },
  deleteProduct: (_id) => {
    return $.ajax({
      url: API_URL + "products/" + _id,
      method: "DELETE",
    });
  },
};
