import Image from "next/image";


export interface IProduct {
    id: number,
    image: string,
    name: string,
    title: string,
    description: string,
    price: number
}

const ProductCard = ({ product }: { product: IProduct }) => {
    return (
        <div className="">
            <div className="card bg-base-100 w-full  shadow-sm">
                <figure>
                    <Image
                        src={product?.image}
                        alt="Shoes"
                        width={500}
                        height={200}
                    />

                </figure>
                <div className="card-body">
                    <h2 className="card-title">{product?.title}</h2>
                    <p>{product?.description}</p>
                    <p>{product?.price}</p>
                    <div className="card-actions justify-end">
                        <button className="btn btn-primary">Buy Now</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;