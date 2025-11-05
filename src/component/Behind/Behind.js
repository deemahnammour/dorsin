import React from 'react';
import './behind.css';
import Data from '../../Data';

const Behind = () =>{

    const behinditem = Data.behind.map((item)=>{
        return(
            <div className='col-md-3'>
                <div className='box'>
                    <img src={item.img} alt='img' />
                    <h4>{item.name}</h4>
                    <span>{item.title}</span>
                </div>
            </div>

        )
    })
    return(

       <section className='behind'>
        <div className='container'>
            <div className='row'>
                <div className='col-lg-12'>
                    <h2>BEHIND THE PEOPLE</h2>
                    <p>It is a long established fact that create category leading brand experiences a reader will be distracted by the <br/> readable content of a page when looking at its layout.</p>
                </div>
            </div>

            <div className='row '>
               {behinditem}
            </div>
        </div>
       </section>

       

    )
}

export default Behind;