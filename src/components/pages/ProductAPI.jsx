import axios from "axios";
import React, { useEffect, useState } from "react";
import Loading from "../common/Loading";
import { useDispatch, useSelector } from "react-redux";
import { addTocart, deleteCart } from "../../reduxjs/slice/cartSlice";

export default function ProductAPI() {
  let [categoryData, setCategoryData] = useState([]);
  let [brandData, setBrandData] = useState([]);
  let [productData, setProductData] = useState([]);
  let [loading, setLoading] = useState(false);

  let getCategory = async () => {
    try {
      console.log('getCategory: calling categories API')
      let apiRes = await axios.get(
        `https://wscubetech.co/ecommerce-api/categories.php`,
      );
      console.log('getCategory: response', apiRes?.data)
      let apiData = apiRes.data;
      let { data } = apiData || {};
      setCategoryData(data || []);
    } catch (err) {
      console.error('getCategory error', err);
      setCategoryData([]);
    }
  };

  let getBrands = async () => {
    try {
      console.log('getBrands: calling brands API')
      let apiRes = await axios.get(
        `https://wscubetech.co/ecommerce-api/brands.php`,
      );
      console.log('getBrands: response', apiRes?.data)
      let apiData = apiRes.data;
      let { data } = apiData || {};
      setBrandData(data || []);
    } catch (err) {
      console.error('getBrands error', err);
      setBrandData([]);
    }
  };

  let getProducts = () => {
    setLoading(true)
    axios
      .get(`https://wscubetech.co/ecommerce-api/products.php`)
      .then((res) => {
        console.log('getProducts: response', res?.data)
        return res.data
      })
      .then((finalRes) => {
        let { data } = finalRes || {};
        setProductData(data || []);
        setLoading(false)
      })
      .catch((err) => {
        console.error('getProducts error', err)
        setProductData([])
        setLoading(false)
      });


  };

  useEffect(() => {
    getProducts();
  }, []); 

  useEffect(() => {
    getCategory();
    getBrands();
  }, []);

  // show a simple UI message when filters are empty (helps debugging)
  const filtersEmpty = categoryData.length === 0 && brandData.length === 0;

  return (
    <section className="max-w-6xl mx-auto px-4 py-12 product-layout">
      <aside className="border border-[#e5e7eb] rounded-lg p-4">
        
        <div className="flex justify-between p-3">
          <h3> FILTERS </h3>
          <button>CLEAR ALL</button>
        </div>

        <div className="p-3 h-[230px] overflow-y-auto">
          <h3 className="font-bold text-2xl">Categories</h3>
          <ul>
            {categoryData.map((obj, index) => {
              return (
                <li key={index}>
                  <input type="checkbox" /> {obj.name}
                </li>
              );
            })}
          </ul>
        </div>
        <div className="p-3 h-[230px] overflow-y-auto">
          <h3 className="font-bold text-2xl">Brand</h3>
          <ul>
            {brandData.map((obj, index) => {
              return (
                <li key={index}>
                  <input type="checkbox" /> {obj.name}
                </li>
              );
            })}
          </ul>
        </div>
        </aside>

        <div className="border border-transparent p-0">
          <div className="flex justify-end mb-4">
            <select name="" className="border p-2 rounded" id="">
              <option value="">Sort by : Recommended</option>
              <option value="">Name : A to Z</option>
              <option value="">Name : Z to A</option>
              <option value="">Price : Low to High</option>
              <option value="">Price : High to Low</option>
            </select>
          </div>
          

          {loading ? (
            <div style={{display:'grid', gridTemplateColumns:'repeat(4, minmax(0,1fr))', gap:'1rem', marginTop:'1.25rem'}}>
              <Loading />
              <Loading />
              <Loading />
              <Loading />
            </div>
          ) : (
            <div style={{display:'grid', gridTemplateColumns:'repeat(4, minmax(0,1fr))', gap:'1rem', marginTop:'1.25rem'}}>
              {productData.map((obj, index) => {
                return <ProdDuctCard productData={obj} key={index} />;
              })}
            </div>
          )}
        </div>
      
    </section>
  );
}

function ProdDuctCard({ productData }) {
   let cart= useSelector( (store)=>store.cartStore.cart ) //Array


  
  let { name, description, price, image,id} = productData;

 let checkMyProductinCart=cart.find((obj)=>obj.id==id) //
  

 let dispatch =useDispatch()
  let addtoCartBTN=()=>{
      let cartObj={
        id,
        name,
        image,
        price,
        qty:1
      }

      dispatch(addTocart(cartObj))
      

      
  }

  let deleteCartBtn=()=>{
    if(confirm("Are you sure want to delete?")){
        dispatch(deleteCart({id}))
    }
  }
  return (
    <div className="border rounded-lg overflow-hidden shadow-sm bg-white">
      <img className="w-full h-40 object-cover" src={image} alt={name} />
      <div className="p-4 flex flex-col gap-3">
        <h3 className="font-bold text-lg">{name}</h3>
        <p className="text-sm text-slate-600 line-clamp-2">{description}</p>

        <div className="mt-2 flex items-center justify-between">
          <div className="text-lg font-semibold">Rs. {price}</div>
          {checkMyProductinCart ? (
            <button onClick={deleteCartBtn} className="bg-red-500 text-white px-3 py-1 rounded">Remove</button>
          ) : (
            <button onClick={addtoCartBTN} className="bg-yellow-500 px-3 py-1 rounded">Add</button>
          )}
        </div>
      </div>
    </div>
  );
}