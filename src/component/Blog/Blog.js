import React from 'react';
import './Blog.css';
import Data from '../../Data';


const Blog =()=>{
    const blogitem = Data.blo.map((item)=>{
        return(
            <div className='col-md-4'>
                <div className='box'>
                    <img src={item.img}/>
                    <h5>{item.domin}</h5>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <button>{item.btn}<i class="mdi mdi-arrow-right"></i></button>
                </div>
            </div>

        )
    })



    return(
        <section className='blog'>
            <div className='container'>
                <div className='row'>
                    <div className='col-lg-12'>
                        <h2>BLOG</h2>
                        <p>Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean class at a euismod mus luctus quam.</p>
                    </div>
                </div>

                <div className='row'>
                    {blogitem}
                </div>
            </div>
        </section>

    )
}


export default Blog;