import React from 'react';
import Data from '../../../Data';
import Servitem from './servitem';
import './services.css';
import online from './../../../assets/online.svg';


const Services = () => {
    const item = Data.serv.map((itembox)=>{
        return(
     
        <div className='col-md-4'>
         <Servitem  title={itembox.title}
                    text={itembox.text}
                    icon={itembox.icon} />
        </div>
      
        )

    })

    return(
        <section className='services'>
            <div className='container'>
                <div className='row'>
                    <div className='col-lg-12 col-md-12'>
                        <h2>our services</h2>
                        <p>etiam sed.intredum consequat proin vestibulum class at a euismod mus luctus <br/>
                         quam.etiam sed. intredum consequat proin vestibulum </p>
                    </div>
                </div>

                <div className='row'>   
                    {item}
                </div>

                <div className='row last'>

                    <div className='col-md-6 last1' >
                        <h3>A digital web design studio creating modern & engaging online experiences</h3>
                        <p>Etiam sedintredum consequat proin vestibulum class at a euismod mus luctus
                         quam.etiam sed. intredum consequat proin vestibulum </p>
                         <ul>
                            <li>We put a lot of effort in design</li>
                            <li>The most important ingredient of successful website</li>
                            <li>Sed ut perspiciatis undo omnis iste natus error sit</li>
                            <li>Submit Your Orgnization</li>   
                        </ul>
                        <button type='submit'> learn more </button>
                    </div>

                    <div className='col-md-6'>
                        <img src={online}  title=''/>
                    </div>
                </div>
            </div>
        </section>
    )
}


export default Services;

