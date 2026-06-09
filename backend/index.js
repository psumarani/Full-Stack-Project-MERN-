import cors from "cors"; // cross - cross origin resource sharing
import express, { urlencoded } from "express"; // framework for building web applications
import mongoose from "mongoose"; // Object Data Modeling (ODM) library for MongoDB

const app = express();
app.use(express.json());
app.use(cors());
app.use(urlencoded());
mongoose
  .connect("mongodb://localhost:27017/restaurants")
  .then((ack) => {
    if (ack) {
      console.log("Connected to mongodb");
    }
  })
  .catch((err) => {
    console.log("Error in mongodb connection", err);
  });

// create schema for restaurant (collection)
// creating a validation schema for restaurant collection

const orderSchema = new mongoose.Schema({
  // create a schema for restaurant collection.
  orderName: String,
  qty: Number,
  price: Number,
  location: String,
  contactNo: String,
});

const orderCollection = new mongoose.model("orders", orderSchema); // create a model for restaurant collection.

//storing the products 

const productSchema = new mongoose.Schema({
  category: String,
  price: Number,
  rating: { rate: Number, count: Number },
  description: String,
  image: String,
  title: String,
  id: Number,
  _id: String
});

const productCollection = new mongoose.model("product-cart", productSchema); // defined schema and created collection 

const masterProductData = new mongoose.model("allproducts", productSchema);

// storing products 

app.post("/addToCart", (req, res) => {
  productCollection.findOne({ title: req.body.title }).then((AlreadyAddedToCart) => {
    if (AlreadyAddedToCart) {
      res.send("Already added to cart")
    } else {
      const newCartItem = productCollection(req.body);
      newCartItem.save()
        .then((isProductAdded) => {
          if (isProductAdded) {
            res.send("Item added to cart !!.");
          } else {

            res.send("Error.Try again to add to cart");

          }
        }).catch((exeerror) => {
          console.log(exeerror);
          res.send("Error try again after sometime");
        });
    }

  }).catch((exe) => {
    console.log(exe);
    res.send("unable to add product to cart,");
  })
});


//menu collection creation
const menuSchema = new mongoose.Schema({
  itemName: String,
  price: Number,
  stock: Number,
});

const menuCollection = new mongoose.model("menu", menuSchema); // create a model for menu collection.

app.post("/add-menu", (req, res) => {
  menuCollection
    .findOne({ itemName: req.body.itemName })
    .then((isMenuPresent) => {
      if (isMenuPresent) {
        res.send(
          "Menu already present with same name, please change the menu name"
        ); // if menu is already present with same name, send error message to frontend
      } else {
        const newMenu = menuCollection(req.body);
        newMenu
          .save()
          .then((isMenuCreated) => {
            if (isMenuCreated) {
              res.send("Menu created successfully thank you !");
            } else {
              res.send("Error try again to create menu !"); // if menu is not created successfully, send error message to frontend
            }
          })
          .catch((err) => {
            console.log("Error in creating menu", err);
          }); // if there is an error in creating menu, log the error to console
      }
    })
    .catch(); // if there is an error in finding menu, log the error to console
});

// define routes for our application
app.get("/", (req, res) => {
  res.send("Welcome to Node Express.js ");
});

app.get("/login", (req, res) => {
  // to login to the application
  console.log("req sent ", req.body);
});

app.get("/enquiry", (req, res) => {
  // to send an enquiry to the restaurant
  console.log("query params sent from frontend", req.query.name, req.query.age);
  res.send("Got query params thank you !");
});

app.post("/place-order", (req, res) => {
  // to place an order
  console.log("order request", req.body); // check if order is already placed with same name or not
  orderCollection
    .findOne({ orderName: req.body.orderName })
    .then((isOrderPlaced) => {
      // check if order is already placed with same name or not
      if (isOrderPlaced) {
        res.send(
          "Order already placed with same name, please change the order name",
        ); // if order is already placed with same name, send error message to frontend
      } else {
        const newOrder = orderCollection(req.body); //
        newOrder
          .save()
          .then((isSaveSuccess) => {
            if (isSaveSuccess) {
              res.send("Order placed successfully thank you !");
            } else {
              res.send("Failed to place an order, please try again !"); // if order is not saved successfully, send error message to frontend
            }
          })
          .catch((exe) => {
            console.log("Error in saving order", exe);
          }); // if there is an error in saving order, log the error to console
      }
    });
});

// To view all the orders placed !!

app.get("/my-orders", async (req, res) => {
  // to view all the orders placed
  const allOrders = await orderCollection.find(); // find all the orders from the collection and send it to frontend
  console.log("all orders", allOrders);
  res.send(allOrders);
});

// TO view all the products in the carts

app.get("/cart-items", async (req, res) => {
  const allorders = await productCollection.find();
  console.log("All Items in the cart", allorders);
  res.send(allorders);

});


// route to update existing records

app.put("/update-menu", async (req, res) => {
  try {
    const isMenuUpdated = await menuCollection.findOneAndUpdate(
      { itemName: req.body.itemName },
      req.body,
      { returnDocument: true }
    )

    if (isMenuUpdated) {
      res.send("Menu updated successfully");
    }
    else {
      res.send("Error in updation process");
    }

  } catch (error) {

    console.log("err", error);
    res.send("Error in updating");

  };
});

// route to update orders list

app.put("/update-orders", async (req, res) => {
  try {
    const isOrderUpdated = await orderCollection.findOneAndUpdate(
      { orderName: req.body.orderName },
      req.body,
      { returnDocument: true }
    );

    if (isOrderUpdated) {
      res.send("Your order is updated ");
    }
    else {
      res.send("updation error ")
    }

  } catch (error) {
    console.log("Error :", error);
    res.send("Error in updating");
  }
});

// route to delet an order from the collection(orderCollection).

app.delete("/delete-order", async (req, res) => {
  try {
    const isOrderDeleted = await orderCollection.findOneAndDelete(
      { orderName: req.query.orderName }
    );

    if (isOrderDeleted) {
      res.send("Order deleted successfully !! ");
    }
    else {
      res.send("order not found or donot exist.");
    }

  } catch (error) {
    console.log(error);
    
    res.send("Internal server Error.Please try after sometime ! ");

  }
});

// route for menu deletion from menu collection (menuCollection ).

app.delete("/delete-menu", async (req, res) => {
  try {
    const isMenuDeleted = await menuCollection.findOneAndDelete(
      { itemName: req.body.itemName }
    );
    if (isMenuDeleted) {
      res.send("Menu successfully deleted !");
    }
    else {
      res.send("Menu not exist.");
    }

  }
  catch (error) {
    res.send("Error !!.Try after some time ");

  }
});

// Route for deleting the cart Item

app.delete("/delete-cartItem", async (req, res) => {
  console.log(req.query.title);

  try {
    const iscartItemDeleted = await productCollection.findOneAndDelete({ title: req.query.title });
    if (iscartItemDeleted) {
      res.send("Product deleted from cart successfully");
    } else {
      res.send("Product not deleted.Try again later !!");
    }
  } catch (error) {
    console.log(error);
    res.status(500).send("Server error");
  }
});

app.get("/getAllProducts", async (req, res) => {
  const allProducts = await masterProductData.find();
  res.send(allProducts);
});

// Create our own server. so we need our own port number

app.listen(8000, () => {
  console.log("server running in port", 8000);
});
