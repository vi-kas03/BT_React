

export const initialstate={count:[]}
function ReduceRedex(State = initialstate, action) {
    switch (action.type) {
        case "INCRE":
            return  {count:[...State.count,action.product]}
        case "DECRE":
            return { count: State.count - 1 }
        case "reset":
            return { count: 0 }
        default:
            return State
    }
}

export default ReduceRedex;