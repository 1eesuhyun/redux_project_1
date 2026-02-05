import {useState, useEffect} from "react";
import {useSelector, useDispatch} from "react-redux";
import {FETCH_FOOD_LIST} from "../actions/types";
import fetchFoodList from "../actions/foodActions";
import {Link} from "react-router";

function FoodList() {
    // 처리
    const [curpage, setCurpage] = useState(1);
    const dispatch = useDispatch(); // Action 함수
    useEffect(() => {
        dispatch(fetchFoodList(curpage));
    }, [curpage]);
    /*
        state : food, recipe, seoul, board
                  |
                foods
     */
    const food_list = useSelector(state => state.foods.foodList.list);
    const totalpage = useSelector(state => state.foods.foodList.totalpage)
    const endPage = useSelector(state => state.foods.foodList.endPage)
    const startPage = useSelector(state => state.foods.foodList.startPage)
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
                    food_list && food_list.map((food) =>
                        <div className="col-md-3" key={food.fno}>
                            <div className="thumbnail">
                                <Link to={`/detail/${food.fno}`}>
                                    <img src={food.poster} style={{"width": "210px", "height": "160px"}}/>
                                    <div className="caption">
                                        <p>{food.name}</p>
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

export default FoodList