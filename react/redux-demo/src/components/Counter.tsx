import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../slices/store";
import { decrement, decrementbyvalue, increment, incrementbyvalue } from "../slices/counterslice";

function Counter() {
    const count = useSelector( (state:RootState)=>state.counter.value)
    // reading state from global store
    const dispatch = useDispatch();
    return ( 
        <>
            <h2>Count: {count}</h2>

            <button onClick={()=>{dispatch(increment())}}>+</button>
            <button onClick={()=>{dispatch(decrement())}}>-</button>            
            <button onClick={()=>{dispatch(incrementbyvalue(2))}}>+ by 2</button>            
            <button onClick={()=>{dispatch(decrementbyvalue(2))}}>- by 2</button>      
                  {/* here 2 passed as payload */}

        </>
     );
}

export default Counter;