// pages/Products.jsx
const productList = [
  {
    id: 1,
    name: "Men's T-Shirt",
    description: "Comfortable cotton t-shirt for daily wear.",
    image: "https://assets.myntassets.com/f_webp,dpr_1.5,q_60,w_210,c_limit,fl_progressive/assets/images/12027418/2022/9/15/b5f7623a-cc63-43b2-bed7-1ad9ab3070921663221186524LevisMenNavyBlueSolidRoundNeckLoungeT-shirts1.jpg",
    price: "$20"
  },
  {
    id: 2,
    name: "Ladies Handbag",
    description: "Elegant leather handbag with long strap.",
    image: "https://assets.myntassets.com/f_webp,dpr_1.5,q_60,w_210,c_limit,fl_progressive/assets/images/34008218/2025/5/24/5992045f-4497-4f9e-a686-609ad7d128d41748091385917-ZOUK-Floral-Printed-Leather-Half-Moon-Handheld-Bag-961174809-1.jpg",
    price: "$45"
  },
  {
    id: 3,
    name: "Bluetooth Headphones",
    description: "Noise-canceling over-ear headphones.",
    image: "https://assets.myntassets.com/f_webp,dpr_1.5,q_60,w_210,c_limit,fl_progressive/assets/images/34339177/2025/6/10/f8a5e5cf-475c-4ce7-a439-58b66d927c7a1749534651655-Boult-Q-With-70H-Battery-ENC-Mic-40mm-Drivers-4-EQ-Modes-Ove-1.jpg",
    price: "$75"
  },
  {
    id: 4,
    name: "Running Shoes",
    description: "Lightweight shoes ideal for jogging.",
    image: "https://assets.myntassets.com/f_webp,dpr_1.5,q_60,w_210,c_limit,fl_progressive/assets/images/2025/MARCH/5/o857Z6dR_d55369591b4249c38e60c1979f0a3600.jpg",
    price: "$60"
  },
  {
    id: 5,
    name: "Smart Watch",
    description: "Track fitness and get notifications on the go.",
    image: "https://assets.myntassets.com/f_webp,dpr_1.5,q_60,w_210,c_limit,fl_progressive/assets/images/30141372/2024/7/9/34fcc3f0-09a1-4baa-ab03-c1d129d9971c1720504664161-Watch-Pro-2-2861720504664108-1.jpg",
    price: "$99"
  },
  {
    id: 6,
    name: "Sunglasses",
    description: "UV protection stylish sunglasses.",
    image: "https://assets.myntassets.com/f_webp,dpr_1.5,q_60,w_210,c_limit,fl_progressive/assets/images/2311896/2018/6/4/17c6f6d6-7b35-41e7-80a4-f3336e12827f1528117828856-HRX-by-Hrithik-Roshan-Men-Square-Sunglasses-MFB-PN-CY-80249-7151528117828405-1.jpg",
    price: "$25"
  }
];

export default function Products() {
  return (
    <div className="row">
      {productList.map((product) => (
        <div key={product.id} className="col-sm-6 col-md-4 col-lg-3 col-6 mb-4">
          <div className="card h-100">
            <img src={product.image} className="card-img-top" alt={product.name} />
            <div className="card-body">
              <h5 className="card-title">{product.name}</h5>
              <p className="card-text">{product.description}</p>
              <p className="fw-bold">{product.price}</p>
              <button className="btn btn-primary w-100">Add to Cart</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
