import Link from "next/link";


export const dynamic = "force-dynamic";
export default async function Home() {

return (
 <>
    <Link href="/dashboard">Dashboard</Link>
 </>
)
}
/*
const product: Product = {
    id: "p001",
    title: "Wireless Mouse",
    price: "2500",
    description: "Ergonomic wireless mouse with USB receiver",
    category: "Electronics",
    stock: 50
};

const products:Product[] = [product];*/
