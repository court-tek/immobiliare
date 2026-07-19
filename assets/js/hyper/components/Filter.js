import { h, text } from "hyperapp";
import { jsxify } from "../config/utilities.js";
const jsx = jsxify(h) /** @jsx jsx */

/*
    actions
*/
/*
    Template page to create new pages quickly
*/
export default function Filter(props) {
    return (
        <div className="filters">
            <h1>This is for your filters</h1>
        </div>  
    )
}