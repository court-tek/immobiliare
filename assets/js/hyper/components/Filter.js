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
        <div className="filter">
            <h4>filter</h4>
            <select name="propertyType">
                <option value="volvo">New Homes</option>
                <option value="saab">Homes</option>
                <option value="mercedes">Rooms</option>
                <option value="audi">Offices</option>
                <option value="audi">Commercial Properties</option>
                <option value="audi">Transfers</option>
                <option value="audi">Garages</option>
                <option value="audi">Buildings</option>
            </select>
            <div class="form-group">
                <p class="filter__radio-title">transaction</p>
                <input type="radio" id="buy" name="fav_transaction" value="BUT" />
                <label for="html">buy</label><br/>
                <input type="radio" id="rent" name="fav_transaction" value="RENT" />
                <label for="css">rent</label><br/>
            </div>
        </div>  
    )
}