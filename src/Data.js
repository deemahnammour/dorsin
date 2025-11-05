
import { faDiamond , faHeart , faFile , faStar } from "@fortawesome/free-solid-svg-icons";
import behind1 from './component/images/behind1.png';
import behind2 from './component/images/behind2.png';
import behind3 from './component/images/behind3.png';
import behind4 from './component/images/behind4.png';
import rev1 from './component/images/review1.png';
import rev2 from './component/images/review2.png';
import rev3 from './component/images/review3.png';
import blo1 from './component/images/blog1.jpg';
import blo2 from './component/images/blog2.jpg';
import blo3 from './component/images/blog3.jpg';





const Data = {
    serv :[
        {
            icon: faDiamond,
            title: 'Digital Design',
            text: 'some quick example text to bulid on the card title and make up the bulk of the card'
        },
        {
            icon: faFile,
            title: 'Unlimited Colors',
            text: 'some quick example text to bulid on the card title and make up the bulk of the card'
        },
        {
            icon: faStar,
            title: 'Strategy Solutions',
            text: 'some quick example text to bulid on the card title and make up the bulk of the card'
        },
        {
            icon: faFile,
            title: 'Awesome Support',
            text: 'some quick example text to bulid on the card title and make up the bulk of the card'
        },
        {
            icon: faDiamond,
            title: 'Truly Multipurpose',
            text: 'some quick example text to bulid on the card title and make up the bulk of the card'
        },
        {
            icon: faHeart,
            title: 'Easy to customize',
            text: 'some quick example text to bulid on the card title and make up the bulk of the card'
        },
    ],

    pricing : [
        {
            title :'ECONOMY' , 
            price : '$9.90',
            time : 'Billng Pre Month',
            Bandwidth : '1GB',
            Onlinespace: '50 MB',
            Support: 'No',
            Domain: '1',
            HidenFees: 'No'
        },
        {
            title :'DELUXE' , 
            price : '$19.90',
            time : 'Billng Pre Month',
            Bandwidth : '15GB',
            Onlinespace: '30 MB',
            Support: 'No',
            Domain: '2',
            HidenFees: 'Yes'
        },
        {
            title :'ULTIMATE' , 
            price : '$29.90',
            time : 'Billng Pre Year',
            Bandwidth : '10GB',
            Onlinespace: '500 MB',
            Support: 'yes',
            Domain: '3',
            HidenFees: 'No'
        },
       
    ],

    behind: [
        {
            img: behind1,
            name: 'Frank Johnson',
            title: 'CEO'
        },

        {
            img: behind2,
            name: 'Elaine Stclair',
            title: 'DESIGNER'
        },

        {
            img: behind3,
            name: 'Wanda Arthur',
            title: 'DEVELOPER'
        },

        {
            img: behind4,
            name: 'Joshua Stemple',
            title: 'MANAGER'
        }
    ],

    review:[
        {
            img: rev1,
            text:'“I feel confident imposing change on myself. It is a lot more fun progressing than looking back. That is why I need to throw curve balls.”',
            name: 'RUBEN REED '

        },
        {
            img: rev2,
            text:'“Our task must be to free ourselves by widening our circle of compassion to embrace all living creatures and the whole of nature and its beauty.”',
            name: 'MICHAEL P. HOWLETT'

        },
        {
            img: rev3 ,
            text:'“I have learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel.”',
            name: 'THERESA D. SINCLAIR'

        },
    ],
    blo: [
        {
            img: blo1,
            domin:'UI & UX Design',
            title:'Doing a cross country road trip',
            text:'She packed her seven versalia, put her initial into the belt and made herself on the way..',
            btn: 'Read More'

        },
        {
            img: blo2,
            domin:'UI & UX Design',
            title:'Doing a cross country road trip',
            text:'She packed her seven versalia, put her initial into the belt and made herself on the way..',
            btn: 'Read More'

        },
        {
            img: blo3,
            domin:'UI & UX Design',
            title:'Doing a cross country road trip',
            text:'She packed her seven versalia, put her initial into the belt and made herself on the way..',
            btn: 'Read More'

        }
    ]
 



}

export default Data;