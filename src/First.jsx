import React from "react";
import styled from "styled-components";
import Nature from "./assets/images/nature.jpeg";
import "./assets/css/first.css";
// styled heading
const Heading = styled.h1`
  color: red;
  background-color: pink;
  text-align: center;
  font-size: 90px;
  font-family: sans-serif;
`;

// functional component
const First = () => {
  return (
    <>
      <Heading>First Components</Heading>
     <img className="image" src={Nature} alt="nature" />
    </>
  );
};

export default First;