import { getAllCategories } from "@/lib/services/category.services";
import CategorySlider from "./_Components/CategorySlider/CategorySlider";
import MainSlider from "./_Components/MainSlider/MainSlider";
import { ICategory, ICategoryResponse } from "@/lib/interfaces/category";
import TrendingProducts from "./_Components/TrendingProducts/TrendingProducts";


export default async function Home() {
  const res: ICategoryResponse = await getAllCategories()
    const data: ICategory = res.data
  return (
    <>
    <MainSlider/>
    <CategorySlider data={data} />
    <TrendingProducts/>

    </>
  );
}
