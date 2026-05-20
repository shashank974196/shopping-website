require("dotenv").config();
const port = process.env.PORT || 4001;
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const path = require("path");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const cloudinary = require("cloudinary").v2;
const { CloudinaryStorage } = require("multer-storage-cloudinary");

app.use(express.json());
app.use(cors());

// Connect to MongoDB — update password/cluster as needed
mongoose.connect(
  "mongodb+srv://shashank974196:Sha%401234@cluster777.ptqbicz.mongodb.net/shopper-new?appName=Cluster777"
).then(() => console.log("MongoDB Connected"))
 .catch(err => console.log("MongoDB Error:", err));

app.get("/", (req, res) => {
  res.send("Shopper API is running 🛍️");
});

// ─── IMAGE UPLOAD (CLOUDINARY) ────────────────────────────────────────────────
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: "shopper_products",
    allowed_formats: ["jpg", "png", "jpeg", "webp"],
  },
});

const upload = multer({ storage });

app.post("/upload", upload.single("product"), (req, res) => {
  res.json({ success: 1, image_url: req.file.path }); // Cloudinary returns URL in req.file.path
});

// ─── PRODUCT SCHEMA ──────────────────────────────────────────────────────────
const Product = mongoose.model("Product", {
  id:        { type: Number, required: true },
  name:      { type: String, required: true },
  image:     { type: String, required: true },
  category:  { type: String, required: true },   // men | women | kids
  new_price: { type: Number, required: true },
  old_price: { type: Number, required: true },
  rating:    { type: Number, default: 4.2 },
  reviews:   { type: Number, default: 128 },
  tags:      { type: [String], default: [] },
  date:      { type: Date, default: Date.now },
  available: { type: Boolean, default: true },
});

// CRUD – Products
app.post("/addproduct", async (req, res) => {
  const products = await Product.find({});
  const id = products.length > 0 ? products.slice(-1)[0].id + 1 : 1;
  const product = new Product({ id, ...req.body });
  await product.save();
  res.json({ success: true, name: req.body.name });
});

app.post("/removeproduct", async (req, res) => {
  await Product.findOneAndDelete({ id: req.body.id });
  res.json({ success: true });
});

app.get("/allproducts", async (req, res) => {
  res.send(await Product.find({}));
});

// Search & filter
app.get("/products/search", async (req, res) => {
  const { q, category, sort, minPrice, maxPrice } = req.query;
  let filter = { available: true };
  if (category && category !== "all") filter.category = category;
  if (q) filter.name = { $regex: q, $options: "i" };
  if (minPrice || maxPrice) {
    filter.new_price = {};
    if (minPrice) filter.new_price.$gte = Number(minPrice);
    if (maxPrice) filter.new_price.$lte = Number(maxPrice);
  }
  let query = Product.find(filter);
  if (sort === "price_asc")  query = query.sort({ new_price: 1 });
  else if (sort === "price_desc") query = query.sort({ new_price: -1 });
  else if (sort === "rating")     query = query.sort({ rating: -1 });
  else if (sort === "discount") {
    const all = await Product.find(filter);
    const sorted = all.sort((a,b)=>((b.old_price-b.new_price)/b.old_price)-((a.old_price-a.new_price)/a.old_price));
    return res.send(sorted);
  }
  res.send(await query.exec());
});

app.get("/newcollections", async (req, res) => {
  const products = await Product.find({}).sort({ date: -1 }).limit(8);
  res.send(products);
});

app.get("/popularinwomen", async (req, res) => {
  const products = await Product.find({ category: "women" }).sort({ rating: -1 }).limit(4);
  res.send(products);
});

app.get("/popularinmen", async (req, res) => {
  const products = await Product.find({ category: "men" }).sort({ rating: -1 }).limit(4);
  res.send(products);
});

app.get("/popularinkids", async (req, res) => {
  const products = await Product.find({ category: "kids" }).sort({ rating: -1 }).limit(4);
  res.send(products);
});

app.get("/featuredproducts", async (req, res) => {
  const products = await Product.find({}).sort({ rating: -1 }).limit(8);
  res.send(products);
});

// ─── USER SCHEMA ─────────────────────────────────────────────────────────────
const User = mongoose.model("User", {
  name:     { type: String },
  email:    { type: String, unique: true },
  password: { type: String },
  cartData: { type: Object, default: {} },
  wishlist: { type: [Number], default: [] },
  date:     { type: Date, default: Date.now },
});

// Auth
app.post("/signup", async (req, res) => {
  if (await User.findOne({ email: req.body.email }))
    return res.status(400).json({ success: false, errors: "Account already exists with this email" });
  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  let cart = {};
  for (let i = 0; i < 300; i++) cart[i] = 0;
  const user = new User({ name: req.body.username, email: req.body.email, password: hashedPassword, cartData: cart });
  await user.save();
  const token = jwt.sign({ user: { id: user.id } }, "secret_shopper");
  res.json({ success: true, token });
});

app.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(400).json({ success: false, errors: "Invalid email or password" });
  const ok = await bcrypt.compare(req.body.password, user.password);
  if (!ok) return res.status(400).json({ success: false, errors: "Invalid email or password" });
  const token = jwt.sign({ user: { id: user.id } }, "secret_shopper");
  res.json({ success: true, token, name: user.name });
});

// Middleware
const fetchUser = async (req, res, next) => {
  const token = req.header("auth-token");
  if (!token) return res.status(401).send({ errors: "Please authenticate" });
  try {
    req.user = jwt.verify(token, "secret_shopper").user;
    next();
  } catch { res.status(401).send({ errors: "Invalid token" }); }
};

// Cart
app.post("/addtocart", fetchUser, async (req, res) => {
  let u = await User.findOne({ _id: req.user.id });
  u.cartData[req.body.itemId] = (u.cartData[req.body.itemId] || 0) + 1;
  await User.findOneAndUpdate({ _id: req.user.id }, { cartData: u.cartData });
  res.json({ success: true });
});

app.post("/removefromcart", fetchUser, async (req, res) => {
  let u = await User.findOne({ _id: req.user.id });
  if (u.cartData[req.body.itemId] > 0) u.cartData[req.body.itemId]--;
  await User.findOneAndUpdate({ _id: req.user.id }, { cartData: u.cartData });
  res.json({ success: true });
});

app.post("/getcart", fetchUser, async (req, res) => {
  const u = await User.findOne({ _id: req.user.id });
  res.json(u.cartData);
});

// Wishlist
app.post("/wishlist/toggle", fetchUser, async (req, res) => {
  let u = await User.findOne({ _id: req.user.id });
  const pid = Number(req.body.productId);
  const idx = u.wishlist.indexOf(pid);
  if (idx === -1) u.wishlist.push(pid);
  else u.wishlist.splice(idx, 1);
  await User.findOneAndUpdate({ _id: req.user.id }, { wishlist: u.wishlist });
  res.json({ success: true, wishlist: u.wishlist, added: idx === -1 });
});

app.get("/wishlist", fetchUser, async (req, res) => {
  const u = await User.findOne({ _id: req.user.id });
  res.json(u.wishlist || []);
});

// Get user profile
app.get("/profile", fetchUser, async (req, res) => {
  const u = await User.findOne({ _id: req.user.id }, { password: 0 });
  res.json(u);
});

app.listen(port, () => console.log(`Server running on port ${port} 🚀`));
