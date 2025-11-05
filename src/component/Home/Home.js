import React, { Fragment } from 'react';
import Header from './Header/Header';
import './Home.css';
import Services from './Services/services';
import Bannar from './Bannar/Bannar';
import Pricing from '../Pricing/pricing';
import Behind from '../Behind/Behind';
import Review from '../Review/review';
import Blog from '../Blog/Blog';





const Home = () => {
    return(
        <Fragment>
        <Header/>
        <Services/>
        <Bannar/>
        <Pricing/>
        <Behind/>
        <Review/>
        <Blog/>
        
        </Fragment>
    )
}

export default Home;