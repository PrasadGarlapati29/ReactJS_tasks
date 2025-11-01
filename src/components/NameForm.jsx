import React, { Component } from "react";

class NameForm extends Component {
  constructor(props) {
    super(props);

    this.state = {
      firstName: "",
      lastName: "",
      result: ""
    };
  }

  handleFirstNameChange = (event) => {
    this.setState({ firstName: event.target.value });
  };

  handleLastNameChange = (event) => {
    this.setState({ lastName: event.target.value });
  };

  handleSubmit = () => {
    const fullResult =
      "First " + this.state.firstName + " Last " + this.state.lastName;

    this.setState({ result: fullResult });
  };

  render() {
    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h2>Combine First and Last Name</h2>

        <div>
          <label>First Name: </label>
          <input
            type="text"
            value={this.state.firstName}
            onChange={this.handleFirstNameChange}
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Last Name: </label>
          <input
            type="text"
            value={this.state.lastName}
            onChange={this.handleLastNameChange}
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <button onClick={this.handleSubmit}>Submit</button>
        </div>

        <div style={{ marginTop: "20px", fontWeight: "bold" }}>
          <p>Result: {this.state.result}</p>
        </div>
      </div>
    );
  }
}

export default NameForm;
