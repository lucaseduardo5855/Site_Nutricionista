import {createGlobalStyle} from 'styled-components'

const globalStyle = createGlobalStyle`
  *{
    padding: 0;
    margin: 0;
    box-sizing: border-box;
    outline: noe;
  }

  html, body{
    height: 100%; //tela toda
  }

  button{
    background-color: none;
    border: none;
  }

  a{
    text-decoration: none;
  }
`
export default globalStyle;
