import logo from './logo.svg';
import './App.css';
import './MyRoutes'
import { ButtonTrp, ButtonLin } from './components/Button.js'
import imagem from './img/LogoCCA.png';


function App() {

  return (
    <div>
      <header>
        <div className="containerHeader">
          <div className="cardLogo">
            <img id='logo' src={imagem} alt="" />
            <h3>CCA</h3>
          </div>
          <div className='cardMenu'>
            <ButtonLin content='COMUNICAÇÃO' />
            <ButtonLin content='SENSORIAIS' />
            <ButtonLin content='EDUCATIVO' />
            <ButtonLin content='INTERAÇÃO' />
            <ButtonLin content='MOTORA' />
            <div className="cardLogin">
              <ButtonTrp
                content='LOGIN'
              />
              <button id="buttonCadastro">CADASTRO</button>
            </div>

          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
