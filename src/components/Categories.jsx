import React, { Component } from "react";

export class Categories extends Component {
  constructor(props) {
    super(props)
    this.state = {
      categories: [
        {
          key: "all",
          name: "Все",
        },
        {
          key: "Real Madrit",
          name: "Real Madrit",
        },
        {
          key: "Barcelona",
          name: "Barcelona",
        },
        {
          key: "Juventus",
          name: "Juventus",
        },
        {
          key: "Manchester United",
          name: "Manchester United",
        },
        {
          key: "Manchester City",
          name: "Manchester City",
        },
        {
          key: "Arsenal",
          name: "Arsenal",
        },
      ],
    };
  }
  render() {
    return (
      <div className="categories">
        {this.state.categories.map((el) => (
          <div key={el.key} onClick={() => this.props.chooseCategory(el.key)}>{el.name}</div>
        ))}
      </div>
    );
  }
}

export default Categories;
