import Nav from "../component/Nav.jsx";
import Questions from "../component/Questions.jsx";
import Reasons from "../component/Reasons.jsx";
import Subscription from "../component/Subscription.jsx";
import Trends from "../component/Trends.jsx";
import Footer from "../component/Footer.jsx";

function Home() {
  return (
    <div className="bg-black px-30 text-white pd-10">
      <Nav />
      <Trends/>
      <Reasons />  
      <Questions />
      <Subscription/>
      <Footer />
    </div>
  );
}

export default Home;