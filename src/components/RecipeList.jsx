import {useState, useEffect} from "react";
import {useSelector, useDispatch} from "react-redux";
import {FETCH_RECIPE_LIST} from "../actions/types";
import fetchRecipeList from "../actions/recipeActions";
import {Link} from "react-router";

function RecipeList() {
    // 처리
    const [curpage, setCurpage] = useState(1);
    const dispatch = useDispatch(); // Action 함수
    useEffect(() => {
        dispatch(fetchRecipeList(curpage));
    }, [curpage]);
    /*
        state : food, recipe, seoul, board
                  |
                foods
     */
    const recipe_list = useSelector(state => state.recipes.recipeList.list);
    const totalpage = useSelector(state => state.recipes.recipeList.totalpage)
    const endPage = useSelector(state => state.recipes.recipeList.endPage)
    const startPage = useSelector(state => state.recipes.recipeList.startPage)
    // food_list => Map으로 전송된 모든 값
    const pageChange = (page) => {
        setCurpage(page)
    }
    const prev = () => {
        setCurpage(startPage - 1)
    }
    const next = () => {
        setCurpage(endPage + 1)
    }
    const row = []
    if (startPage > 1) {
        row.push(
            <li><a className={"a-link"} onClick={prev}>&laquo;</a></li>
        )
    }
    for (let i = startPage; i <= endPage; i++) {
        row.push(
            <li className={i===curpage?"active":""}><a className={"a-link"} onClick={()=>pageChange(i)}>{i}</a></li>
        )
    }
    if (endPage < totalpage) {
        row.push(
            <li><a className={"a-link"} onClick={next}>&raquo;</a></li>
        )
    }

    return (
        <div className={"container"}>
            <div className={"row"}>
                {
                    recipe_list && recipe_list.map((recipe) =>
                        <div className="col-md-3" key={recipe.no}>
                            <div className="thumbnail">
                                <Link to={`/recipe/detail/${recipe.no}`}>
                                    <img src={recipe.poster} style={{"width": "210px", "height": "160px"}}/>
                                    <div className="caption">
                                        <p>{recipe.title}</p>
                                    </div>
                                </Link>
                            </div>
                        </div>
                    )
                }
            </div>
            <div className={"row text-center"} style={{"marginTop":"10px"}}>
                <ul className={"pagination"}>
                    {row}
                </ul>
            </div>
        </div>
    )
}

export default RecipeList