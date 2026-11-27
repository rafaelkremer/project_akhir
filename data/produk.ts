interface ProdukItem {
  id: number;
  image: string;
  title: string;
  category : string;
  price: string;
}
export const produkSaya: ProdukItem[] = [
    {
         id: 1,
        image: "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/486296/sub/goods_486296_sub17_3x4.jpg?width=400",
        title: "Sweater KAWS",
        category : "Men's sweat",
        price: "$100",
     },
    {
      id: 2,
        image: "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/489984/sub/goods_489984_sub17_3x4.jpg",
        title: "Sweater Peanuts",
        category : "Men's sweat",
        price: "$115",
    },
    {
      id: 3,
        image: "https://image.uniqlo.com/UQ/ST3/AsianCommon/imagesgoods/489982/item/goods_02_489982_3x4.jpg?width=400",
        title: "Sweater Peanuts",
        category : "Men's sweat",
        price: "$160",     
    },
]