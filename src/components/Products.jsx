function Products({ cart, setCart }) {
    return (
        <button onClick={() => setCart(cart + 1)}>
        Add to Cart
        </button>
    );
}
export default Products;

