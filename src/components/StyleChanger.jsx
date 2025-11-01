import React, { Component } from "react";

class StyleChanger extends Component {
  constructor(props) {
    super(props);

    this.state = {
      textStyle:{
        backgroundColor:"transparent",
        color:"black",
        fontStyle:"normal",
        textDecoration:"none",
        padding:"10px",
      }
    };
  }

  applyStyle = () => {
    this.setState({ 
    textStyle:{
        backgroundColor:"green",
        color:"red",
        fontStyle:"italic",
        textDecoration:"underline",
        padding:"10px",
    }
     });
  };

  resetStyle = () => {
    this.setState({
        textStyle:{
            backgroundColor:"transparent",
            color:"black",
            fontStyle:"normal",
            textDecoration:"none",
            padding:"10px",
        }   });
  };

  render() {
    return (
      <div style={{ textAlign: "center" }}>
        <h2> Style Changer App</h2>

        <button onClick={this.applyStyle}>Apply Style</button>
        <button onClick={this.resetStyle}>
          Reset Style
        </button>
        <p style={this.state.textStyle}>This is a sample text.</p>
      </div>
    );
  }
}
export default StyleChanger;
