import {
  Product,
  ProductContsatiner,
  ProductName,
  ProductsContainer,
  ProductsContent,
  ProductsTitle,
} from "./Products.elements";
import { products } from "data/products";

const Products = () => {
  return (
    <>
      <ProductsContainer>
        <ProductsTitle>LA FAMILIA VITALÍNEA</ProductsTitle>
        <ProductsContent>
          {products.map((product) => {
            return (
              <ProductContsatiner key={product.name}>
                <Product src={product.img} alt={product.name} />
                <ProductName>{product.name}</ProductName>
              </ProductContsatiner>
            );
          })}
        </ProductsContent>
      </ProductsContainer>
    </>
  );
};

export default Products;
