import React from "react";
import styled from 'styled-components'
import Produto1 from './view/Produto1'
import Produto2 from './view/Produto2'
import Produto3 from './view/Produto3'
import { GlobalStyle } from "./view/StyledComponents";

const Container = styled.div`
  display: flex;
  flex-direction: column;
  padding: 40px;
  align-items: center;

  @media(min-width: 768px){
    flex-direction: row;
    justify-content: center;
    gap: 40px;
  }
`
const Header = styled.header`
  background-color: rgba(100, 95, 95, 0.5);
  margin-bottom: 5px;
`

function App() {
  return (
<>
<GlobalStyle/>
<Header>
<h1 style={{textAlign: 'center', color: 'white'}}>Loja do Tarnished</h1>
<h2 style={{textAlign: 'center', marginTop: '5px', color: 'white'}}>(Tentativa de Página Responsiva)</h2>
</Header>
<Container>
  <Produto1/>
  <Produto2/>
  <Produto3/>
</Container>
</>
  );
}

export default App;
