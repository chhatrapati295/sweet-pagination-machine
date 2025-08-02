import { useEffect, useState } from "react";
import Pagination from "./components/Pagination";

interface IProduct {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
}

interface IProductData {
  products: IProduct[];
  total: number;
  limit: number;
  skip: number;
}

function App() {
  const [productData, setProductData] = useState<IProductData>({
    products: [],
    total: 0,
    limit: 0,
    skip: 0,
  });
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [page, setPage] = useState<number>(1);
  const limit = 9;

  useEffect(() => {
    // TRIGGER DATA FETCH WHENEVER PAGE CHANGES
    fetchData();
  }, [page]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      // DYNAMICALLY FETCH PRODUCTS BASED ON PAGE AND LIMIT
      const url = await fetch(
        `https://dummyjson.com/products?limit=${limit}&skip=${
          (page - 1) * limit
        }&select=title,price,thumbnail`
      );
      const responseData = await url.json();

      // SAVE RESPONSE TO STATE
      setProductData(responseData);
    } catch (err) {
      // HANDLE FETCH ERROR
      console.error(err);
    } finally {
      // RESET LOADING STATE AFTER FETCH
      setIsLoading(false);
    }
  };

  const handleSetPage = (id: number) => {
    // SET NEW PAGE FROM PAGINATION COMPONENT
    setPage(id);
  };

  return (
    <main className="flex flex-col gap-8 p-4">
      <h1 className="text-center text-2xl font-semibold">Apni Dukaan</h1>

      <Pagination
        totalPages={Math.ceil(productData?.total / limit)} // COMPUTE TOTAL PAGES DYNAMICALLY ( MATH.CEIL() WILL MAKE 1.2 -----> 2 , SO WE USE IT FOR MAX POSSIBLE COUNT )
        currentPage={page}
        handleSetPage={handleSetPage}
      />

      <div className="flex items-center justify-center min-h-60 overflow-y-auto bg-gray-100 p-2 rounded-md">
        {isLoading ? (
          <p className="text-xl font-semibold">Loading...</p>
        ) : productData?.products?.length > 0 ? (
          <div className="grid grid-cols-3 gap-2">
            {productData?.products?.map((item) => {
              return (
                <div
                  key={item?.id}
                  className="flex flex-col gap-2 border rounded-md p-1 bg-white"
                >
                  <img
                    src={item?.thumbnail}
                    width={80}
                    height={80}
                    alt={item?.title}
                  />
                  <span className="font-medium text-xs">{item?.title}</span>
                </div>
              );
            })}
          </div>
        ) : (
          // WHEN NO DATA IS RETURNED
          <p>No products found!</p>
        )}
      </div>
    </main>
  );
}

export default App;
