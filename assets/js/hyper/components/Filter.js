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
            {/* Type of property */}
            <select name="propertyType" placeholder="Type">
                <option value="volvo">New Homes</option>
                <option value="saab">Homes</option>
                <option value="mercedes">Rooms</option>
                <option value="audi">Offices</option>
                <option value="audi">Commercial Properties</option>
                <option value="audi">Transfers</option>
                <option value="audi">Garages</option>
                <option value="audi">Buildings</option>
            </select>
            {/* Transaction type */}
            <div class="filter__trans-type">
                <p class="filter__radio-title">transaction</p>
                <input type="radio" id="buy" name="fav_transaction" value="BUT" />
                <label for="html">buy</label><br/>
                <input type="radio" id="rent" name="fav_transaction" value="RENT" />
                <label for="css">rent</label><br/>
            </div>
            {/* min and max price */}
            <div class="filter__prices">
                <select>
                    <option value="" disabled selected>min</option>
                    <option value="hurr">Durr</option>
                </select>
                <select>
                    <option value="" disabled selected>max</option>
                    <option value="hurr">Durr</option>
                </select>
            </div>
            {/* number of rooms select */}
            <div class="filter__rooms-section">
                <p class="filter__checkbox-title">rooms</p>
                <input type="checkbox" id="1" name="1" value="1" />
                <label for="1">1</label><br/>
                <input type="checkbox" id="2" name="2" value="2" />
                <label for="2">2</label><br/>
                <input type="checkbox" id="3" name="3" value="3" />
                <label for="3">3</label><br/>
                <input type="checkbox" id="4" name="4" value="4" />
                <label for="4">4</label><br/>
                <input type="checkbox" id="5" name="5" value="5" />
                <label for="5">5 or more</label><br/>
            </div>
            {/* extra filters */}
            <div class="filter__moar">
                <p class="filter__checkbox-title">more filters</p>
                <input type="checkbox" id="1" name="1" value="1" />
                <label for="1">rent to own</label><br/>
                <input type="checkbox" id="2" name="2" value="2" />
                <label for="2">planned new development</label><br/>
                <input type="checkbox" id="3" name="3" value="3" />
                <label for="3">finished new home</label><br/>
            </div>
        </div>  
    )
}