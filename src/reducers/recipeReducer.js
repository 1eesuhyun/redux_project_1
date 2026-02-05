import {FETCH_RECIPE_LIST, FETCH_RECIPE_DETAIL} from "../actions/types";

const recipeState = {
    recipeList: [],
    recipe_detail: {}
}

export default function (state = recipeState, action) {
    switch (action.type) {
        case FETCH_RECIPE_LIST:
            return {
                ...state,
                recipeList: action.payload
            }
        case FETCH_RECIPE_DETAIL:
            return {
                ...state,
                recipe_detail: action.payload
            }
        default:
            return state;
    }
}