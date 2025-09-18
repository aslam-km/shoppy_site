import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice=createSlice({
    name:"wishlist",
    initialState:[],
    reducers:{

        addToWishlist:(state,action)=>{

            const existingProduct=state.find(pro=>pro.id==action.payload.id)
            if(existingProduct){
                alert("product alreay in your wishlist.....")
            }
            else{
                state.push(action.payload)
            }

        },
        deleteFromWishlist:(state,action)=>{
            return state.filter(pro=>pro.id!=action.payload)
        }

    }

})
export const {addToWishlist,deleteFromWishlist}=wishlistSlice.actions
export default wishlistSlice.reducer