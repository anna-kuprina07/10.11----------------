
import { Component } from "react";
import { clubs } from "./data/club";

import ClubInfo from "./components/ClubInfo";
import Achievements from "./components/Achievements";
import Team from "./components/Team";

import "./App.css";

class App extends Component {
  state = {
    selectedClub: 0
  };

  render() {
    const club = clubs[this.state.selectedClub];

    return (
      <div className="container">
        <h1>Football Clubs</h1>

        <div className="buttons">
          {clubs.map((club, index) => (
            <button
              key={index}
              onClick={() => this.setState({ selectedClub: index })}
            >
              {club.name}
            </button>
          ))}
        </div>

        <ClubInfo club={club} />

        <Achievements achievements={club.achievements} />

        <Team players={club.players} />
      </div>
    );
  }
}

export default App;
