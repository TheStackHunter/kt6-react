import "./main.css";

function Main() {
  return (
    <div className="main">
      <div className="hero">
        <div className="hero_content">
          <div className="hero_badge">
            <img src="/images/svitok.png" />
            <p>Hot Recipes</p>
          </div>
          <div className="hero_title">
            Spicy delicious <br />
            chicken wings
          </div>
          <div className="hero_desc">
            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod{" "}
            <br /> tempor incididunt ut labore et dolore magna aliqut enim ad
            minim{" "}
          </div>
          <div className="hero_meta">
            <div className="hero_meta-item">
              <img src="/images/timer.png" />
              <p>30 Minutes</p>
            </div>
            <div className="hero_meta-item2">
              <img src="/images/forkKnife.png" />
              <p>Chicken</p>
            </div>
          </div>
          <div className="hero_footer">
            <div className="hero_author">
              <img src="/images/ellipse.png" />
              <div className="hero_author-info">
                <p>John Smith</p>
                <p>15 March 2022</p>
              </div>
            </div>
            <button className="hero_btn">
              <p>View Recipes</p>
              <img src="/images/playCircle.png" />
            </button>
          </div>
        </div>
        <div className="hero_image">
          <img src="/images/mask1.png" />
        </div>
      </div>
      <div className="categories">
        <div className="categories_list">
          <div className="categories_item">
            <div className="categories_item-img">
              <img src="/images/breakfast.png" alt="" />
            </div>
            <div className="categories_item-title">
              <p>Breakfast</p>
            </div>
          </div>

          <div className="categories_item2">
            <div className="categories_item-img">
              <img src="/images/vegan.png" alt="" />
            </div>
            <div className="categories_item-title">
              <p>Vegan</p>
            </div>
          </div>

          <div className="categories_item3">
            <div className="categories_item-img">
              <img src="/images/meat.png" alt="" />
            </div>
            <div className="categories_item-title">
              <p>Meat</p>
            </div>
          </div>

          <div className="categories_item4">
            <div className="categories_item-img">
              <img src="/images/dessert.png" alt="" />
            </div>
            <div className="categories_item-title">
              <p>Dessert</p>
            </div>
          </div>

          <div className="categories_item5">
            <div className="categories_item-img">
              <img src="/images/lunch.png" alt="" />
            </div>
            <div className="categories_item-title">
              <p>Lunch</p>
            </div>
          </div>

          <div className="categories_item6">
            <div className="categories_item-img">
              <img src="/images/chocolate.png" alt="" />
            </div>
            <div className="categories_item-title">
              <p>Chocolate</p>
            </div>
          </div>
        </div>
        <div className="recipes_header">
          <p>Simple and tasty recipes</p>
          <p>
            Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod
            tempor incididunt ut <br /> labore et dolore magna aliqut enim ad
            minim{" "}
          </p>
        </div>
        <div className="recipes_grid">
          <div className="recipe_card">
            <div className="recipe_card-image ">
              <img src="/images/cheseeburger.png" />
              <button className="recipe_card-like">
                <img src="/images/heart.png" />
              </button>
            </div>
            <div className="recipe_card-content">
              <div className="recipe_card-title">
                <p>
                  Big and Juicy Wagyu Beef <br /> Cheeseburger
                </p>
              </div>
              <div className="recipe_card-meta">
                <div className="recipe_card_meta-item ">
                  <img src="/images/timer.png" />
                  <p>30 Minutes</p>
                </div>
                <div className="recipe_card_meta-item">
                  <img src="/images/forkKnife.png" />
                  <p>Snack</p>
                </div>
              </div>
            </div>
          </div>
          <div className="recipe_card2">
            <div className="recipe_card-image2 ">
              <img src="/images/ginger sause.png" />
              <button className="recipe_card-like2">
                <img src="/images/heart2.png" />
              </button>
            </div>
            <div className="recipe_card-content2">
              <div className="recipe_card-title2">
                <p>
                  Fresh Lime Roasted Salmon with <br /> Ginger Sauce
                </p>
              </div>
              <div className="recipe_card-meta2">
                <div className="recipe_card_meta-item2 ">
                  <img src="/images/timer.png" />
                  <p>30 Minutes</p>
                </div>
                <div className="recipe_card_meta-item2">
                  <img src="/images/forkKnife.png" />
                  <p>Fish</p>
                </div>
              </div>
            </div>
          </div>
          <div className="recipe_card3">
            <div className="recipe_card-image3 ">
              <img src="/images/honey syrup.png" />
              <button className="recipe_card-like3">
                <img src="/images/heart2.png" />
              </button>
            </div>
            <div className="recipe_card-content3">
              <div className="recipe_card-title3">
                <p>
                  Strawberry Oatmeal Pancake <br /> with Honey Syrup
                </p>
              </div>
              <div className="recipe_card-meta3">
                <div className="recipe_card_meta-item3 ">
                  <img src="/images/timer.png" />
                  <p>30 Minutes</p>
                </div>
                <div className="recipe_card_meta-item3">
                  <img src="/images/forkKnife.png" />
                  <p>Breakfast</p>
                </div>
              </div>
            </div>
          </div>
          <div className="recipe_card4">
            <div className="recipe_card-image4 ">
              <img src="/images/mayonnaise salad.png" />
              <button className="recipe_card-like4">
                <img src="/images/heart.png" />
              </button>
            </div>
            <div className="recipe_card-content4">
              <div className="recipe_card-title4">
                <p>
                  Fresh and Healthy Mixed <br /> Mayonnaise Salad
                </p>
              </div>
              <div className="recipe_card-meta4">
                <div className="recipe_card_meta-item4 ">
                  <img src="/images/timer.png" />
                  <p>30 Minutes</p>
                </div>
                <div className="recipe_card_meta-item4">
                  <img src="/images/forkKnife.png" />
                  <p>Healthy</p>
                </div>
              </div>
            </div>
          </div>
          <div className="recipe_card5">
            <div className="recipe_card-image5 ">
              <img src="/images/cream chesee.png" />
              <button className="recipe_card-like5">
                <img src="/images/heart2.png" />
              </button>
            </div>
            <div className="recipe_card-content5">
              <div className="recipe_card-title5">
                <p>
                  Chicken Meatballs with Cream <br /> Cheese
                </p>
              </div>
              <div className="recipe_card-meta5">
                <div className="recipe_card_meta-item5 ">
                  <img src="/images/timer.png" />
                  <p>30 Minutes</p>
                </div>
                <div className="recipe_card_meta-item5">
                  <img src="/images/forkKnife.png" />
                  <p>Meat</p>
                </div>
              </div>
            </div>
          </div>
          <img src="/images/ads.png" />
          <div className="recipe_card6">
            <div className="recipe_card-image6 ">
              <img src="/images/orange & blueberry.png" />
              <button className="recipe_card-like6">
                <img src="/images/heart.png" />
              </button>
            </div>
            <div className="recipe_card-content6">
              <div className="recipe_card-title6">
                <p>
                  Fruity Pancake with Orange & <br />
                  Blueberry
                </p>
              </div>
              <div className="recipe_card-meta6">
                <div className="recipe_card_meta-item6 ">
                  <img src="/images/timer.png" />
                  <p>30 Minutes</p>
                </div>
                <div className="recipe_card_meta-item6">
                  <img src="/images/forkKnife.png" />
                  <p>Sweet</p>
                </div>
              </div>
            </div>
          </div>
          <div className="recipe_card7">
            <div className="recipe_card-image7 ">
              <img src="/images/chiken and rice.png" />
              <button className="recipe_card-like7">
                <img src="/images/heart2.png" />
              </button>
            </div>
            <div className="recipe_card-content7">
              <div className="recipe_card-title7">
                <p>
                  The Best Easy One Pot Chicken <br /> and Rice
                </p>
              </div>
              <div className="recipe_card-meta7">
                <div className="recipe_card_meta-item7 ">
                  <img src="/images/timer.png" />
                  <p>30 Minutes</p>
                </div>
                <div className="recipe_card_meta-item7">
                  <img src="/images/forkKnife.png" />
                  <p>Snack</p>
                </div>
              </div>
            </div>
          </div>
          <div className="recipe_card8">
            <div className="recipe_card-image8 ">
              <img src="/images/chicken and bacon.png" />
              <button className="recipe_card-like8">
                <img src="/images/heart2.png" />
              </button>
            </div>
            <div className="recipe_card-content8">
              <div className="recipe_card-title8">
                <p>
                  The Creamiest Creamy Chicken <br /> and Bacon Pasta
                </p>
              </div>
              <div className="recipe_card-meta8">
                <div className="recipe_card_meta-item8 ">
                  <img src="/images/timer.png" />
                  <p>30 Minutes</p>
                </div>
                <div className="recipe_card_meta-item8">
                  <img src="/images/forkKnife.png" />
                  <p>Noodles</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="chef_promo">
          <div className="chef_promo-text">
            <div className="chef_promo-title">
              <p>
                Everyone can be a <br /> chef in their own kitchen
              </p>
            </div>
            <div className="chef_promo-desc">
              <p>
                Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do{" "}
                <br /> eiusmod tempor incididunt ut labore et dolore magna
                aliqut enim <br /> ad minim{" "}
              </p>
            </div>
            <button className="chef_promo-btn">Learn More</button>
          </div>
          <div className="chef_promo-image">
            <img src="/images/povar.png" />
            <img src="/images/meat2.png" />
            <img src="/images/onion.png" />
            <img src="/images/leaf.png" />
            <img src="/images/tomato.png" />
          </div>
        </div>
        <div className="instagram">
          <div className="instagram_header">
            <p>Check out @foodieland on Instagram</p>
            <p>Lorem ipsum dolor sit amet, consectetuipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore <br/> magna aliqut enim ad minim </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Main;
