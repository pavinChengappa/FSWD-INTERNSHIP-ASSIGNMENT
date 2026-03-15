import Header from "./Header";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Card from "./Card";
import Footer from "./Footer";

function App() {
  return (
    <div>
      <Header />
      <Navbar />
      <Hero />

      <h2>Products</h2>
      <Card title="Product 1" description="This is product one" />
      <Card title="Product 2" description="This is product two" />
      <Card title="Product 3" description="This is product three" />

      <Footer />
    </div>
  );
}

export default App;