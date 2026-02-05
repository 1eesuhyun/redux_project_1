import {FETCH_FOOD_LIST,FETCH_FOOD__DETAIL} from "../actions/types";

const foodState = {
    foodList: [],
    food_detail: {}
}

export default function (state = foodState, action){
    switch (action.type) {
        case FETCH_FOOD_LIST:
            return {
                ...state,
                foodList: action.payload
            }
            case FETCH_FOOD__DETAIL:
                return {
                    ...state,
                    food_detail: action.payload
                }
                default:
                    return state;
    }
}