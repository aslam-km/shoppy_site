import { configureStore } from "@reduxjs/toolkit";
import productReducer from './slices/productslice'
import wishlistReducer from './slices/wishlistslice'
import cartReducer from './slices/cartSlice'
const ShopifyStore= configureStore({

    reducer:{

        productReducer:productReducer,
        wishlistReducer:wishlistReducer,
        cartReducer:cartReducer
    }
})
export default ShopifyStore