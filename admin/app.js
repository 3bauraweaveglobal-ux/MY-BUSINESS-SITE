<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>3B AuraWeave Global | Handcrafted Decor, Spices & Agro Export</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: Arial, sans-serif; }
    body { background-color: #eaeded; color: #0f1111; }
    header { position: sticky; top: 0; z-index: 1000; box-shadow: 0 2px 6px rgba(0,0,0,0.3); }
    .amz-top { background: #131921; color: #fff; display: flex; align-items: center; justify-content: space-between; padding: 10px 20px; gap: 15px; flex-wrap: wrap; }
    .amz-logo { display: flex; align-items: center; gap: 10px; font-size: 22px; font-weight: bold; color: #fff; text-decoration: none; line-height: 1.1; }
    .amz-logo img { height: 42px; width: auto; border-radius: 4px; display: none; }
    .amz-logo span { color: #ff9900; font-size: 12px; display: block; letter-spacing: 1px; }
    .amz-loc { font-size: 12px; color: #ccc; }
    .amz-loc b { font-size: 13px; color: #fff; display: block; }
    .amz-search { display: flex; flex: 1; min-width: 260px; max-width: 720px; height: 40px; }
    .amz-search select { background: #e6e6e6; border: none; padding: 0 10px; border-radius: 4px 0 0 4px; font-size: 12px; cursor: pointer; }
    .amz-search input { width: 100%; border: none; padding: 0 12px; font-size: 14px; outline: none; }
    .amz-search button { background: #febd69; border: none; padding: 0 18px; border-radius: 0 4px 4px 0; cursor: pointer; font-weight: bold; }
    .amz-right { display: flex; gap: 18px; align-items: center; }
    .amz-right a { color: #fff; text-decoration: none; font-size: 12px; }
    .amz-right a b { font-size: 13px; display: block; }
    .amz-inquiry-btn { background: #ff9900; color: #131921 !important; padding: 8px 14px; border-radius: 4px; font-weight: bold; font-size: 13px !important; }
    .amz-sub { background: #232f3e; padding: 8px 20px; display: flex; gap: 18px; overflow-x: auto; }
    .amz-sub a { color: #fff; text-decoration: none; font-size: 13px; white-space: nowrap; padding: 4px 8px; cursor: pointer; }
    .hero { background: linear-gradient(135deg, #1f3a52 0%, #2c5364 100%); color: white; text-align: center; padding: 55px 20px; }
    .hero h1 { font-size: 36px; margin-bottom: 12px; color: #ff9900; }
    .hero p { font-size: 16px; max-width: 760px; margin: 0 auto 24px; color: #f0f0f0; line-height: 1.5; }
    .hero-btn { background: #febd69; color: #111; padding: 12px 26px; text-decoration: none; font-weight: bold; border-radius: 4px; display: inline-block; }
    .container { max-width: 1300px; margin: 30px auto; padding: 0 20px; }
    .section-title { font-size: 22px; margin-bottom: 20px; color: #131921; border-bottom: 3px solid #ff9900; display: inline-block; padding-bottom: 4px; }
    .product-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px; }
    .card { background: white; padding: 18px; border-radius: 4px; box-shadow: 0 2px 5px rgba(0,0,0,0.08); display: flex; flex-direction: column; justify-content: space-between; }
    .card img.prod-img { width: 100%; height: 220px; object-fit: cover; border-radius: 4px; margin-bottom: 12px; background: #f7f7f7; }
    .card-banner { width: 100%; height: 170px; border-radius: 4px; margin-bottom: 12px; display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 18px; color: #fff; text-align: center; padding: 15px; }
    .bg-brass { background: linear-gradient(135deg, #b8860b, #daa520); }
    .bg-basket { background: linear-gradient(135deg, #8b5a2b, #cd853f); }
    .bg-spices { background: linear-gradient(135deg, #b22222, #d2691e); }
    .bg-agro { background: linear-gradient(135deg, #2e8b57, #3cb371); }
    .card .cat-tag { font-size: 11px; color: #007185; font-weight: bold; text-transform: uppercase; }
    .card h3 { font-size: 17px; margin: 6px 0; }
    .card .price-tag { font-size: 15px; font-weight: bold; color: #b12704; margin-bottom: 6px; }
    .card p { font-size: 13px; color: #555; margin-bottom: 14px; line-height: 1.4; }
    .card button { background: #ffd814; border: 1px solid #fcd200; padding: 10px; border-radius: 20px; cursor: pointer; font-weight: bold; width: 100%; font-size: 13px; }
    .two-col { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 25px; margin-top: 35px; }
    .box { background: white; padding: 25px; border-radius: 4px; box-shadow: 0 2px 5px rgba(0,0,0,0.08); }
    .box h2 { margin-bottom: 14px; }
    .box p { font-size: 14px; line-height: 1.6; color: #333; margin-bottom: 12px; }
    .form-box input, .form-box textarea { width: 100%; padding: 11px; margin-bottom: 12px; border: 1px solid #ccc; border-radius: 4px; }
    .form-box button { background: #131921; color: #ff9900; border: none; padding: 12px; font-weight: bold; border-radius: 4px; cursor: pointer; width: 100%; }
    footer { background: #131921; color: #ccc; text-align: center; padding: 25px 15px; margin-top: 40px; font-size: 13px; }
    footer b { color: #ff9900; }
  </style>
</head>
<body>
  <header>
    <div class="amz-top">
      <a href="#" class="amz-logo">
        <img id="brandLogo" src="/images/logo.png" alt="Logo" onload="this.style.display='block'">
        <div>3B AuraWeave<span>GLOBAL EXPORT</span></div>
      </a>
      <div class="amz-loc">Exporting Worldwide from<b>Moradabad, India</b></div>
      <div class="amz-search">
        <select id="catSelect" onchange="filterProducts()">
          <option value="all">All Categories</option>
          <option value="brass">Brass Decor</option>
          <option value="basket">Basket & Wall Decor</option>
          <option value="spices">Spices & Rice</option>
          <option value="agro">Organic Agro</option>
        </select>
        <input type="text" id="searchInput" onkeyup="filterProducts()" placeholder="Search Brass Decor, Wall Planters, Spices...">
        <button onclick="filterProducts()">Search</button>
      </div>
      <div class="amz-right">
        <a href="#about">Custom Design<b>OEM / Bulk Orders</b></a>
        <a href="#inquiry" class="amz-inquiry-btn">Bulk Inquiry</a>
      </div>
    </div>
    <nav class="amz-sub">
      <a onclick="setCategory('all')">All Products</a>
      <a onclick="setCategory('brass')">Handcrafted Brass Decor</a>
      <a onclick="setCategory('basket')">Basket & Wall Decor</a>
      <a onclick="setCategory('spices')">Indian Spices & Basmati Rice</a>
      <a onclick="setCategory('agro')">Organic Agro Products</a>
      <a href="#about">About Us</a>
      <a href="#inquiry">Contact & Export Inquiry</a>
    </nav>
  </header>

  <section class="hero">
    <h1>3B AuraWeave Global</h1>
    <p>Direct Manufacturers & Global Exporters of Handcrafted Brass Decor, Wood & Jute Crafts, Authentic Indian Spices, and Premium Basmati Rice from Moradabad, India.</p>
    <a href="#inquiry" class="hero-btn">Request Export Catalog & Pricing</a>
  </section>

  <div class="container">
    <h2 class="section-title">Our Export Product Range</h2>
    <div class="product-grid" id="productGrid">
      <div class="card" data-category="brass">
        <div>
          <div class="card-banner bg-brass">Handcrafted Brass Decor</div>
          <span class="cat-tag">Brass Decor</span>
          <h3>Handcrafted Moradabad Brass Decor</h3>
          <p>Premium solid brass lanterns, vases, bowls, and luxury home accents crafted by skilled artisans.</p>
        </div>
        <button onclick="inquireProduct('Handcrafted Brass Decor')">Send Bulk Inquiry</button>
      </div>
      <div class="card" data-category="basket">
        <div>
          <div class="card-banner bg-basket">Basket & Wall Decor</div>
          <span class="cat-tag">Basket & Wall Decor</span>
          <h3>Woven Jute Baskets & Metal Wall Art</h3>
          <p>Eco-friendly handwoven storage baskets, planters, and modern metallic wall hangings for global retail.</p>
        </div>
        <button onclick="inquireProduct('Basket & Wall Decor')">Send Bulk Inquiry</button>
      </div>
      <div class="card" data-category="spices">
        <div>
          <div class="card-banner bg-spices">Spices & Basmati Rice</div>
          <span class="cat-tag">Spices & Rice</span>
          <h3>Authentic Indian Spices & Basmati Rice</h3>
          <p>Export-grade whole and ground spices, turmeric, cumin, and aged long-grain aromatic Basmati rice.</p>
        </div>
        <button onclick="inquireProduct('Indian Spices & Basmati Rice')">Send Bulk Inquiry</button>
      </div>
      <div class="card" data-category="agro">
        <div>
          <div class="card-banner bg-agro">Organic Agro Products</div>
          <span class="cat-tag">Organic Agro</span>
          <h3>Certified Organic Agro Commodities</h3>
          <p>Farm-fresh pulses, millets, herbal powders, and sustainable agricultural exports packed to international standards.</p>
        </div>
        <button onclick="inquireProduct('Organic Agro Products')">Send Bulk Inquiry</button>
      </div>
    </div>

    <div class="two-col">
      <div class="box" id="about">
        <h2>About 3B AuraWeave Global</h2>
        <p>Based in <b>Moradabad, Uttar Pradesh, India</b>, 3B AuraWeave Global is a trusted manufacturer and exporter connecting Indian craftsmanship and agricultural excellence with international buyers.</p>
        <p>We offer <b>OEM / Custom Branding</b>, strict quality inspection, custom export packaging, and reliable worldwide shipping via air and sea freight.</p>
      </div>
      <div class="box form-box" id="inquiry">
        <h2>Send Bulk / Export Inquiry</h2>
        <input type="text" id="inqName" placeholder="Your Full Name / Company Name">
        <input type="email" id="inqEmail" placeholder="Business Email Address">
        <input type="text" id="inqProduct" placeholder="Product Name (e.g., Brass Wall Planter)">
