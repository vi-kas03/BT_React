// import logo from './logo.svg';
import './App.css';
// import CustomHooks from './CustomHooks';
// import { ChildA } from './childA';
// import OtpTimer from './OTP';
// import Greet from './Sample';
// import State from './State';
// import Run from './Day6';
// import UseEffectDemo from './dependencies';
// import TrafficLight from './dependencies';
// import Find from './Pass';
// import Counter from './Day8';
// import ClassBased from './ClassBasedComponent';
// import JSForm from './JSForm';
// import SimpleLogin from './component/Register';
// import { Task1 } from './component/Task1';
// import { createContext } from 'react';
// export const User=createContext();
// import { Login } from './component/Login';

import { store } from './component/StoreRedux';
import ChildrenForRedux from './component/ChildrenForRedux';
import { Provider } from "react-redux";
function App() {
  // const[username]=useState({
  //   col1:"KILLER",
  //   col2:"killer2"
  // });
  // const Username={
  //   name:"Ramvikas",
  //   age:18
  // }
  return (
    <>
       <div>
        {/* <User.Provider value={Username}>
          <ChildA/>
        </Usōer.Provider> */}
         {/*<CustomHooks/>*/}
         {/* <Login/> */}
             {/* <SimpleLogin name={username}/>  */}
                <Provider store={store}>
                 <ChildrenForRedux />
                </Provider>

       </div>
    </>
  );
}
//this code is updated on monday
export default App;
