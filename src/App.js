import { Fragment } from 'react';
import './App.css';
import Home from './component/Home/Home';
import Navs from './component/Nav/Nav';
import Footer from './component/Footer/Footer'


function App() {
  return (
    <Fragment>
      <Navs/>
      <Home/>
      <Footer/>
    </Fragment>
  );
}
export default App;