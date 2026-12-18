
import  { Component } from "react";

class ClubInfo extends Component<{ club: any }> {
  render() {
   return (
      <div className="club">
        <img src={this.props.club.logo} alt={this.props.club.name} />

        <h2>{this.props.club.name}</h2>
        <p>City: {this.props.club.city}</p>
        <p>Founded: {this.props.club.founded}</p>
      </div>
    );
  }
}

export default ClubInfo;
