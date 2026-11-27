import { produkSaya } from "@/data/produk";
import Image from "next/image";
import Link from "next/link";

type Params = Promise<{
    id: string;
}>

export function generateStaticParams() {
    return produkSaya.map((produk) => ({ id: String(produk.id) }));
}

const ProdukDetail = async ({params}: {params: Params}) => {
const {id} = await params; 
const produk = produkSaya.find((item) => item.id == parseInt(id));
if (!produk) return 
    return(
    <main className="w-full px-6 pt-10 pb-16 sm:px-10">
    <Link
        href="/"
        aria-label="Kembali ke beranda"
        className="group mb-6 inline-flex rounded-full border border-gray-300 p-3 transition-colors hover:border-black hover:bg-black"
    >
            <Image
                src="/image/arrow.svg"
                alt=""
                width={20}
                height={20}
                className="transition-[filter] group-hover:brightness-0 group-hover:invert"
            />
        
    </Link>
    <div className="flex flex-col items-center justify-center gap-10 lg:flex-row">
        <Image src={produk.image} alt={produk.title}
        width={560} height={700} className="h-175 w-140 rounded-md object-cover"/>
        <div className="text-black">
        <h1 className="text-xl font-semibold">{produk.title}</h1>
        <p className="text-[#707072]">{produk.category}</p>
        <p className="pt-4 ">{produk.price}</p>
    

        <div className="mt-5">
            <div className="rounded-full bg-black text-white font-semibold px-4 py-3 text-center cursor-pointer transition-colors hover:bg-gray-400">Add To Bag</div>
            <div className="mt-2 border border-y-gray-300 rounded-full bg-white font-semibold px-4 py-3 text-center cursor-pointer transition-colors hover:border-black">Favourite ♡</div>
        </div>
        
        </div>
    </div>
    </main>
    );
}
export default ProdukDetail;