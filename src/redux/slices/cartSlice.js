import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";

const cartSlice=createSlice({
    name:"cart",
    initialState:[],
    reducers:{

        addToCart:(state,action)=>{
             const existingProduct=state.find(pro=>pro.id==action.payload.id)
             if(existingProduct){
                const remainingProduct=state.filter(pro=>pro.id==action.payload.id)
                existingProduct.quantity++
                existingProduct.totalPrice=existingProduct.quantity*existingProduct.price
                
                state=[...remainingProduct,existingProduct]
                alert("Product quantity incremented")
             }
             else{
                state.push({...action.payload,quantity:1,totalPrice:action.payload.price})
             }
        },

        removeFromCart:(state,action)=>{
            return state.filter(pro=>pro.id!=action.payload)
        },
        incrementQuantity:(state,action)=>{
            const existingProduct=state.find(pro=>pro.id==action.payload)
            const remainingProduct=state.filter(pro=>pro.id!=existingProduct.id)
            existingProduct.quantity++
            existingProduct.totalPrice=existingProduct.quantity*existingProduct.price
            state=[...remainingProduct,existingProduct]
        },

        decrementQuantity:(state,action)=>{
            const existingProduct=state.find(pro=>pro.id==action.payload)
            const remainingProduct=state.filter(pro=>pro.id!=existingProduct.id)
           
           existingProduct.quantity--
           
            existingProduct.totalPrice=existingProduct.quantity*existingProduct.price

            state=[...remainingProduct,existingProduct]

        },

        emptyCart:(state,action)=>{
            return []
        }

        
        
        

    }

})

export const {addToCart,removeFromCart,incrementQuantity,decrementQuantity,emptyCart}=cartSlice.actions
export default cartSlice.reducer
