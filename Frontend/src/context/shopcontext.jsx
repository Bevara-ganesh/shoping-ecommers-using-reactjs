
import { useEffect } from "react";
import { createContext } from "react";
// import all_product from "../components/Assets/all_product";
import { useState } from "react";

export const ShopContext = createContext(null);
  const getdefaultcart = () =>{
        let cart = {};
      
        for (let index = 0; index < 300+1; index++) {
    cart[index]= 0;
}

        return cart;
    }
 export const ShopContextProvider = (props) => {

     const [all_product,setAll_product] = useState([]);
     const [cartitems,setcartitems] = useState(getdefaultcart())

      useEffect(()=>{
          fetch('http://localhost:4000/allproducts')
          .then((response)=>response.json())
          .then((data)=>setAll_product(data))

          if(localStorage.getItem('auth-token')){
            fetch('http://localhost:4000/getcart',{
                method:'POST',
                headers:{
                    Accept:'application/form-data',
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'content-Type':'application/json',
                },
                body:""
            }).then((response)=>response.json())
            .then((data)=>setcartitems(data));
          }
      },[])
      

    
     const addtocart = (itemId)=>{
         setcartitems((prev)=>({...prev,[itemId]:prev[itemId]+1}))
         if(localStorage.getItem('auth-token')){
            fetch('http://localhost:4000/addtocart',{
                method:'POST',
                headers:{
                    accept:'application/form-data',
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'content-Type':'application/json',
                },
                body:JSON.stringify({"item":itemId}),
            })
            .then((response)=>response.json())
            .then((data)=>console.log(data));
         }
        }
       
        const removefromcart = (itemId) => {
    setcartitems((prev) => ({ ...prev, [itemId]: prev[itemId] -1 }));
       if(localStorage.getItem('auth-token')){
        fetch('http://localhost:4000/removefromcart',{
                method:'POST',
                headers:{
                    accept:'application/form-data',
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'content-Type':'application/json',
                },
                body:JSON.stringify({"item":itemId}),
            })
            .then((response)=>response.json())
            .then((data)=>console.log(data));
}

        }


 const deletefromcart = (itemId) => {
    setcartitems((prev) => ({ ...prev, [itemId]: 0 }));
    if(localStorage.getItem('auth-token')){
        fetch('http://localhost:4000/deletefromcart',{
                method:'POST',
                headers:{
                    accept:'application/form-data',
                    'auth-token':`${localStorage.getItem('auth-token')}`,
                    'content-Type':'application/json',
                },
                body:JSON.stringify({"item":itemId}),
            })
            .then((response)=>response.json())
            .then((data)=>console.log(data));
    }
};

   const gettotalcartamount = () => {
       let totalamount = 0;
       for(const item in cartitems)
       {
          if ( cartitems[item] > 0 )
          {
            let iteminfo = all_product.find((product)=>product.id===Number(item))
            totalamount += iteminfo.new_price * cartitems[item];
          }
        }
        return totalamount;
   }
        

   const gettotalcartitems = () =>{
    let totalitems = 0 ;
    for(const item in cartitems){
        if (cartitems[item]> 0){
            totalitems +=cartitems[item];
        }
    }
    return totalitems;
   }

        const contextvlaue={gettotalcartamount,all_product,cartitems,addtocart,removefromcart , deletefromcart,gettotalcartitems};
    return(
        <ShopContext.Provider value={contextvlaue}>
            {props.children}
        </ShopContext.Provider>
    )
}