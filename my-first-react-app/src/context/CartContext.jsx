import { Children } from "react";
import { act, createContext, useContext, useReducer } from "react";

// 1.Initial State
const initialState = {
    items: [],
    tatal:0,
    itemCount:0
};

// 2.Reducer Function
function cartReducer(state, action){
    switch(action.type){
        case 'ADD_ITEM':{
            const existingItem = state.items.find(
                item => item.id===action.payload.id
            );
            let updatedItems;
            if(existingItem){
                // Increases quantity if exists
                updatedItems = state.items.map(item =>
                    item.id === action.payload.id 
                    ? {...item, quanity: item.quanity +1 }
                    : item
                );
            }else{
                // Add new item
                updatedItems = [...state.items, {...action.payload, quanity: 1}];
            }

            // Calculate totals
            const total = updatedItems.reduce(
                (sum, item) => sum+item.price * item.quanity, 0
            );

            const itemCount = updatedItems.reduce(
                (sum, item) => sum+item.quanity, 0
            );

            return { items: updatedItems, total, itemCount};
        }

        case 'REMOVE_ITEM': {
            const updatedItems = state.items.filter(
                item => item.id !== action.payload
            );
            const total = updatedItems.reduce(
                (sum, item) => sum + item.price * item.quantity, 0
            );
            const itemCount = updatedItems.reduce(
                (sum, item) => sum + item.quantity, 0
            );
            return { items: updatedItems, total, itemCount };
        }

        case 'UPDATE_QUANTITY': {
            const updatedItems = state.items.map(item =>
                item.id === action.payload.id
                    ? { ...item, quantity: Math.max(1, action.payload.quantity) }
                    : item
            );
            const total = updatedItems.reduce(
                (sum, item) => sum + item.price * item.quantity, 0
            );
            const itemCount = updatedItems.reduce(
                (sum, item) => sum + item.quantity, 0
            );
            return { items: updatedItems, total, itemCount };
        }

        case 'CLEAR_CART':
            return initialState;

        default:
            return state;
    }
}

// 3.Create context
const CartContext = createContext();

// 4.Provider Component
export function CartProvider({children}){
    const [state, dispatch ] = useReducer(cartReducer, initialState);

    // Action creaters
    const addItem = (product) => {
        dispatch({type:'ADD_ITEM', payload:product});
    }

    const removeItem = (id) => {
        dispatch({type: 'REMOVE_ITEM', payload: id});
    }

    const updateQuantity = (id, quanity) => {
        dispatch({type:'UPDATE_QUANTITY', payload: {id, quanity}});
    };

    const clearCart = () => {
        dispatch({type: 'CLEAR_CART'});
    }

    const value = {
        ...state, addItem, removeItem, updateQuantity, clearCart
    }

    return (
        <CartContext.Provider value={value}>
            {Children}
        </CartContext.Provider>
    );
}

// 5. Custome Hook
export function useCart(){
    const context = useContext(CartContext);
    if(!context){
        throw new Error('useCart must be used within CartProvider');
    }
    return context;
}