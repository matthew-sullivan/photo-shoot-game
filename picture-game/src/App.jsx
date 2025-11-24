import {useState, useEffect} from 'react';
import Image from './components/Image.jsx';
import {playShutterSound} from './utils/shutterSound.js';
import { saveValue, getValue } from './utils/save.js';
import './App.css';

function App() {
  const [score, setScore] = useState(0);
  const [round, setRound] = useState(1);
  const [position, setPosition] = useState({top:'70%', left:'0%'});
  const animals = [
    {id: 1, src:'tiger.png', alt:'tiger walking.'},
    {id: 2, src:'gorilla.png', alt:'gorilla walking.'},
    {id: 3, src:'anaconda.png', alt:'anaconda slithering.'}
  ]
  const [randomAnimal, setRandomAnimal] = useState(animals[Math.floor(Math.random() * animals.length)]);

  useEffect(() => {
    const interval = setInterval(() => {
      let top = Math.floor(Math.random() * 5) + 70 + '%';
      let left = Math.floor(Math.random() * 10) + 10;

      saveValue(left);

      left = getValue() + '%';
      if (left == 1 + '%')
        updateRound();
      setPosition({top, left});

    }, 1000);
    return () => clearInterval(interval);
  }, [round]);

  const handleClick=() => {
    setScore(score + 1);
    playShutterSound();
  }

  const updateRound = () => {
    setRandomAnimal(animals[Math.floor(Math.random() * animals.length)]);
    const newRound = round + 1;
    setRound(newRound);
  }

  return (
    <div className="container">
      <h1>Score: {score}</h1>
      <h3>Round: {round}</h3>
      <span className="animal" style={{top:position.top, left:position.left}} onClick={handleClick}>
        <Image src={randomAnimal.src} alt={randomAnimal.alt} />
      </span>
    </div>
  );

}

export default App;