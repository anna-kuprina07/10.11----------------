
import  { Component } from "react";

class Achievements extends Component<{ achievements: string[] }> {
  render() {
    return (
      <div className="section">
        <h3>Achievements</h3>

        <ul>
          {this.props.achievements.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Achievements;
