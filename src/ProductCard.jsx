
function ProductCard({name, price, company}) {
  return (
    <div>
      <h2>{name}</h2>
      <p>Price: {price}</p>
      <p>Company: {company}</p>
    </div>
  );
}

export default ProductCard;

