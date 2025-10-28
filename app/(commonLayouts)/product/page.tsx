import ProductCard, { IProduct } from "@/src/components/products/products";

const ProductPage =async () => {
    const res=await fetch("http://localhost:5000/products",{
       cache:"no-store"
    })
    const products=await res.json();
    return (
        <div>
            <h1 className="text-4xl font-bold">Data Fetching,Caching And Revalidation</h1>
            <br />
            <p>All Products: {products.length}</p>
            <div className="grid gap-4 lg:grid-cols-3  md:grid-cols-2  ">
                {
                    products?.map((product:IProduct)=><ProductCard key={product?.id} product={product} />)
                }
            </div>
        </div>
    );
};

export default ProductPage;