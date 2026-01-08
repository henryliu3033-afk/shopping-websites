
export function cartReducer(state, action) {
    switch (action.type) {
        case "ADD_ITEM": {
            const existing = state.items.find(
                (item) => item.id === action.payload.id
            );

            if (existing) {
                return {
                    ...state,
                    items: state.items.map((item) =>
                        item.id === action.payload.id
                            ? { ...item, quantity: item.quantity + 1 }
                            : item
                    ),
                };
            }

            return {
                ...state,
                items: [...state.items, { ...action.payload, quantity: 1 }],
            };
        }

        case "REMOVE_ITEM":
            return {
                ...state,
                items: state.items.filter((item) => item.id !== action.payload),
            };
        case "UPDATE_QTY":
            return {
                ...state,
                items: state.items.map((i) =>
                    i.id === action.payload.id
                        ? { ...i, quantity: action.payload.quantity }
                        : i
                ),
            };

        case "INC_QTY": {
            const id = action.payload;
            return {
                ...state,
                items: state.items.map((i) =>
                    i.id === id ? { ...i, quantity: i.quantity + 1 } : i
                ),
            };
        }

        case "DEC_QTY":
            return {
                ...state,
                items: state.items.map((i) =>
                    i.id === action.payload
                        ? { ...i, quantity: i.quantity - 1 } : i)
                    .filter((i) => i.quantity > 0)
            }
        case "CLEAR_CART":
            return {
                ...state,
                items: [],
            }
        default:
            return state;
    }
}

