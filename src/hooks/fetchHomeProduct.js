import { useEffect, useState } from "react";

const localProductList = [
  {
    id: "1A",
    title: "colorful Almirah",
    price: "5000",
    path: require("../../assets/images/fn2.jpg"),
  },

  {
    id: "1B",
    title: "comfy sofa",
    price: "10000",
    path: require("../../assets/images/fn4.jpg"),
  },

  {
    id: "1C",
    title: "beautiful home furniture",
    price: "15000",
    path: require("../../assets/images/fn3.jpg"),
  },

];


const fetchHomeProduct=()=>{

    const [isLoading, setIsLoading] = useState(false);

    const [data, setData] = useState([]);
    
    const [error, setError] = useState(null);

   

    const fetchData=async() => {

        try{
            setIsLoading(true);
            //
            const timer = new Promise((resolve)=>{
                setTimeout(()=>{
                    resolve("Product 1", "Product 2", "Product 3", "Product 4");
                }, 2000);
                return ()=>clearTimeout(timer);
            });

            const result = await timer;
            setData(localProductList);
            setIsLoading(false);

        }catch(error){
            setError(error);
        }finally{
            setIsLoading(false);
        }
    }
    useEffect(()=>{
     fetchData();
    },[]);

    return{data, isLoading, error}
}
export default fetchHomeProduct;