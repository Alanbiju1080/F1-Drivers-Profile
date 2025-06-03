import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router';
import Signin from './cmp/Signin';
import Details from './cmp/Details';
import Home from './cmp/Home';
import SignUp from './cmp/SignUp';
import Schedules from './cmp/Shedule';
import Results from './cmp/Results';
import Drivers from './cmp/Drivers';
import Teams from './cmp/Teams';
import { UserProvider } from './cmp/UserProvider';
import Forms from './cmp/Forms';

function App() {
  return (
    <>
    <UserProvider>
      <Router>
        <Routes>
          <Route path='/' element={<Signin/>}/>
          <Route path='/signup' element={<SignUp/>}/>
          <Route path='/details' element={<Details/>}/>
          <Route path='/home' element={<Home/>}/>
          <Route path='/schedules' element={<Schedules/>}/>
          <Route path='/results' element={<Results/>}/>
          <Route path='/drivers' element={<Drivers/>}/>
          <Route path='/teams' element={<Teams/>}/>
          <Route path='/forms' element={<Forms/>}/>
        </Routes>
      </Router>
      </UserProvider>
    </>
  );
}

export default App;
