import React, { Fragment } from 'react';
import Data from '../../Data';
import './review.css';


const Review = ()=>{
    const reviewitem= Data.review.map((item)=>{
        return(
            <div className='col-md-4'>
                <div className='box'>
                    <img src={item.img}/>
                    <p>{item.text}</p>
                    <h5>{item.name}</h5>

                </div>
            </div>
        )
    })

    return(
        <Fragment>
        <section className='review'>
            <div className='container'>
                <div className='row'>
                    <div className='col-lg-12'>
                        <h2>WHAT THEY'VE SAID</h2>
                        <p>The Big Oxmox advised her not to do so, because there were thousands of bad Commas, wild Question <br/>
                        Marks and devious Semikoli.</p>
                    </div>
                </div>

                <div className='row'>
                    {reviewitem}

                </div>
            </div>
        </section>

        <section className='let'>
         <div className='overlay'>
            <div className='container'>
                <div className='row '>
                     <div className='col-lg-12 col-md-12'>
                        <h3>Let's Get Started</h3>
                        <p> Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.</p>
                        <button type='submit'> get started</button>
                    </div>

                </div>
            </div>
         </div>
        </section>
        </Fragment>

        

    )
}

export default Review;