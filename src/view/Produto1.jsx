import React from "react";
import styled from "styled-components";

const CardContainer = styled.div`
    background-color: rgba(79, 76, 76, 0.5);
    border-radius: 10px;
    box-shadow: 2px 2px 10px rgba(0,0,0,0.1);
    padding: 20px;
    width: 100%;
    max-width: 300px;
    text-align: center;
    transition: 0.3s;
&:hover{
    transform: scale(1.05);    
};
`

const Img = styled.img`
    width: 100%;
    border-radius: 10px;
`

const Titulo = styled.h2`
    margin: 15px 0;
    color: black;
`

const Texto = styled.p`
    font-size: 14px;
    color: #00000;
    color: black;
`

export default function Card(){
    return(
        <CardContainer>
            <Img src ="Melina_plush.jpg" alt="produto"/>
            <Titulo>R$124,99</Titulo>
            <Texto><b>Pelúcia da Melina</b></Texto>
        </CardContainer>
    )
}