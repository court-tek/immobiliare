import { h, text } from "hyperapp";
import { jsxify } from "../config/utilities.js";
const jsx = jsxify(h) /** @jsx jsx */

/*
    actions
*/

/*
    Template page to create new pages quickly
*/
export default function Listings(props) {
    return (
        <div className="listings">
            <h1>This is for your listings</h1>
        </div>  
    )
}