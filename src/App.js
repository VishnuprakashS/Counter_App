import { Container } from '@mui/material';
import './App.css';
import Header from './components/Header';
import Post from './components/Post';
import 'bootstrap/dist/css/bootstrap.min.css';




function App() {
  return (
    
      <Container>
        <Header />
        <Post/>
      </Container>
    
  );
  
}

export default App;
