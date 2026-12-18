
import { Component } from "react";

class Team extends Component<{ players: string[] }> {
  render() {
    return (
      <div className="section">
        <h3>Team players</h3>

        <ul>
          {this.props.players.map((player, index) => (
            <li key={index}>{player}</li>
          ))}
        </ul>
      </div>
    );
  }
}

export default Team;
