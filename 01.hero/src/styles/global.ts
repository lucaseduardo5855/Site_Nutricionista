import { createGlobalStyle } from "styled-components";

const globalStyle = createGlobalStyle`
  *{
    padding: 0;
    margin: 0;
    box-sizing: border-box;
    outline: noe;
  }

  html, body, #root{
    height: 100%; //tela toda
  }

  body{
    background-color: #F8DFFF;
  }

  button{
    background-color: none;
    border: none;
  }

  a{
    text-decoration: none;
  }
`;
export default globalStyle;
