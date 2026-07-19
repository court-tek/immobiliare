import { h, app } from "hyperapp";
import { jsxify } from '../config/utilities.js';
import { Page } from "../components/page.js";
import { SiteNavigation } from "../components/siteNavigation.js";
import Filter from "../components/Filter.js";
import Listings from "../components/Listings.js";
const jsx = jsxify(h) /** @jsx jsx */


/*
    welcome page
*/
export default function Welcome(props) {
    return (
        <Page>
            <SiteNavigation />
            <section class="content-area">
                <Filter />
                <Listings />
            </section>
        </Page>
    )   
}