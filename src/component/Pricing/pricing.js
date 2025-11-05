import React from 'react';
import './pricing.css';
import Data from '../../Data';


const Pricing = ()=>{
    const itemprice = Data.pricing.map((itembox)=>{
        return(
            <div className='col-md-4'>
                <div className="box">
                     <h6>{itembox.title}</h6>
                     <h4>{itembox.price}</h4>
                     <span>{itembox.time}</span>
                     <ul>
                     <li>
                        <span> Bandwidth: </span> 
                         {itembox.Bandwidth}
                    </li>
                     <li> <span> Onlinespace: </span>
                         {itembox.Onlinespace}
                    </li>
                     <li> <span> Support: </span>
                          {itembox.Support}
                     </li>
                     <li> <span> Domain: </span>
                          {itembox.Domain}
                     </li>
                     <li> <span> HidenFees: </span>
                          {itembox.HidenFees}
                    </li>
                    <button>learn more</button>
                    </ul>
                </div>
            </div>
        )
    })

    return(
        <section className='prices'>
            <div className='container'>
                <div className='row'>
                    <div className='col-lg-12 col-md-12'>
                        <h2>our pricing</h2>
                        <p>call to action pricing table is really crucial to your for your business website. <br/>make your bids stand-out with amazing options.</p>

                    </div>

                    <div className='row'>
                        {itemprice}
                        
                    </div> 


                </div>

            </div>
        </section>

    )
}


export default Pricing;