import { useState } from 'react';
import './App.css';
import Content from './Content';
import Header from './Header';

function App() {
  const [color, setColor] = useState('');
  const [textColor, setTextColor] = useState('black');
  return (
    <div>
      <Header title='Background Color Changing App' />
      <Content color={color}  setColor={setColor} textColor={textColor} setTextColor={setTextColor} />
    </div>
  );
}

export default App;
