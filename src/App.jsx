import React, { Component } from "react";
import Header from "./components/Header";
import Items from "./components/Items";
import Footer from "./components/Footer";
import Categories from "./components/Categories";
import ShowFullItem from "./components/ShowFullItem";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      orders: [],
      correntItems: [],
      items: [
        {
          id: 1,
          title: "Real Madrit",
          img: "image.png",
          desc: "Lorem ipsum dolor sit amet consectetur adipisicing.",
          category: "Real Madrit",
          price: "49.99",
        },
        {
          id: 2,
          title: "Barcelona",
          img: "image copy.png",
          desc: "Lorem ipsum dolor sit amet consectetur adipisicing.",
          category: "Barcelona",
          price: "45.20",
        },
        {
          id: 3,
          title: "Juventus",
          img: "image copy 2.png",
          desc: "Lorem ipsum dolor sit amet consectetur adipisicing.",
          category: "Juventus",
          price: "40.90",
        },
        {
          id: 4,
          title: "Manchester United",
          img: "image copy 3.png",
          desc: "Lorem ipsum dolor sit amet consectetur adipisicing.",
          category: "Manchester United",
          price: "47.00",
        },
        {
          id: 5,
          title: "Manchester City",
          img: "image copy 4.png",
          desc: "Lorem ipsum dolor sit amet consectetur adipisicing.",
          category: "Manchester City",
          price: "42.79",
        },
        {
          id: 6,
          title: "Arsenal",
          img: "image copy 5.png",
          desc: "Lorem ipsum dolor sit amet consectetur adipisicing.",
          category: "Arsenal",
          price: "49.99",
        },
      ],
      showFullItem: false,
      fullItem: {},
    };
    this.state.correntItems = this.state.items;
    this.addToOder = this.addToOder.bind(this);
    this.deleteOder = this.deleteOder.bind(this);
    this.chooseCategory = this.chooseCategory.bind(this);
    this.onShowItem = this.onShowItem.bind(this);
  }
  render() {
    return (
      <div className="wrapper">
        <Header orders={this.state.orders} onDelete={this.deleteOder} />
        <Categories chooseCategory={this.chooseCategory} />
        <Items onShowItem={this.onShowItem} items={this.state.correntItems} onAdd={this.addToOder} />
        {this.state.showFullItem && <ShowFullItem onAdd={this.addToOder} onShowItem={this.onShowItem} item={this.state.fullItem}/>}
        <Footer />
      </div>
    );
  }
onShowItem(item) {
  this.setState({fullItem: item})
  this.setState({showFullItem: !this.state.showFullItem})
}
  chooseCategory(category) {
    if(category === 'all'){
      this.setState({correntItems: this.state.items})
      return
    }
    this.setState({
      correntItems: this.state.items.filter(
        el => el.category === category
      ),
    });
  }
  deleteOder(id) {
    this.setState({ orders: this.state.orders.filter((el) => el.id !== id) });
  }
  addToOder(item) {
    let isInArray = false;
    this.state.orders.forEach((el) => {
      if (el.id === item.id) isInArray = true;
    });
    if (!isInArray) this.setState({ orders: [...this.state.orders, item] });
  }
}

export default App;
