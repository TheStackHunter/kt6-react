import "./recipes.css";

function Recipes() {
  return (
    <div className="recipe">
      <div className="res">
        <div className="recipe_header">
          <div className="recipe_title">
            <p>Health Japanese Fried Rice</p>
          </div>

          <div className="recipe_meta">
            <img src="images/ellipse.png" />
            <div className="recipe_author">
              <p>John Smith</p>
              <p>15 March 2022</p>
            </div>

            <div className="recipe_info">
              <img src="images/timer.png" />
              <div className="recipe_time">
                <p>PREP TIME</p>
                <p>15 Minutes</p>
              </div>
            </div>

            <div className="recipe_info">
              <img src="images/timer.png" />
              <div className="recipe_time">
                <p>PREP TIME</p>
                <p>15 Minutes</p>
              </div>
            </div>
            <div className="recipe_category">
              <img src="/images/forkKnife.png" alt="" />
              <p>Chicken</p>
            </div>
          </div>
        </div>
        <div className="recipe_actions">
          <div className="recipe_action">
            <div className="recipe_action-icon">
              <img src="/images/printer.png" alt="" />
            </div>
            <p>PRINT</p>
          </div>

          <div className="recipe_action">
            <div className="recipe_action-icon">
              <img src="/images/share.png" alt="" />
            </div>
            <p>SHARE</p>
          </div>
        </div>
      </div>

      <div className="recipe_hero">
        <div className="recipe_hero-image">
          <img src="/images/obed.png" alt="" />
        </div>
        <div className="recipe_nutriton">
          <div className="recipe_nutr">
            <div className="recipe_nutriton-title">
              <p>Nutrition Information</p>
            </div>
            <div className="recipe_nutriton-list">
              <p>Calories</p>
              <p>219.9 kcal</p>
            </div>
            <div className="recipe_nutriton-list">
              <p>Total Fat</p>
              <p>10.7 g</p>
            </div>
            <div className="recipe_nutriton-list">
              <p>Protein</p>
              <p>7.9 g</p>
            </div>
            <div className="recipe_nutriton-list">
              <p>Carbohydrate</p>
              <p>22.3 g</p>
            </div>
            <div className="recipe_nutriton-list">
              <p>Cholesterol</p>
              <p>37.4 mg</p>
            </div>
          </div>

          <p>
            adipiscing elit, sed do eiusmod tempor <br /> incididunt ut labore
            et dolore magna aliqua.{" "}
          </p>
        </div>
      </div>

      <p className="text">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud <br /> exercitation ullamco laboris nisi ut aliquip
        ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
        voluptate velit esse cillum dolore eu fugiat nulla pariatur. <br />{" "}
        Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
        officia deserunt mollit anim id est laborum.
      </p>

      <div className="recipe_content">
        <div className="recipe_ingredients">
          <h2 className="recipe_ingredients-title">Ingredients</h2>

          <div className="recipe_ingredients-group">
            <h3>For main dish</h3>
            <label className="recipe_ingredient">
              <input type="checkbox" defaultChecked />
              <span>Lorem ipsum dolor sit amet</span>
            </label>
            <label className="recipe_ingredient">
              <input type="checkbox" />
              <span>Lorem ipsum dolor sit amet</span>
            </label>
            <label className="recipe_ingredient">
              <input type="checkbox" />
              <span>Lorem ipsum dolor sit amet</span>
            </label>
            <label className="recipe_ingredient">
              <input type="checkbox" />
              <span>Lorem ipsum dolor sit amet</span>
            </label>
            <label className="recipe_ingredient">
              <input type="checkbox" />
              <span>Lorem ipsum dolor sit amet</span>
            </label>
          </div>

          <div className="recipe_ingredients-group">
            <h3>For the sauce</h3>
            <label className="recipe_ingredient">
              <input type="checkbox" />
              <span>Lorem ipsum dolor sit amet</span>
            </label>
            <label className="recipe_ingredient">
              <input type="checkbox" />
              <span>Lorem ipsum dolor sit amet</span>
            </label>
            <label className="recipe_ingredient">
              <input type="checkbox" />
              <span>Lorem ipsum dolor sit amet</span>
            </label>
          </div>
        </div>

        <div className="recipe_sidebar">
          <div className="other_recipes">
            <h2 className="other_recipes-title">Other Recipe</h2>

            <div className="other_recipe">
              <img src="/images/meatball.png" alt="" />
              <div>
                <p className="other_recipe-name">
                  Chicken Meatball with Creamy Chees...
                </p>
                <p className="other_recipe-author">By Andreas Paula</p>
              </div>
            </div>

            <div className="other_recipe">
              <img src="/images/creamiest.png" alt="" />
              <div>
                <p className="other_recipe-name">
                  The Creamiest Creamy Chicken an...
                </p>
                <p className="other_recipe-author">By Andreas Paula</p>
              </div>
            </div>

            <div className="other_recipe">
              <img src="/images/kurica.png" alt="" />
              <div>
                <p className="other_recipe-name">
                  The Best Easy One Pot Chicken and Rice
                </p>
                <p className="other_recipe-author">By Andreas Paula</p>
              </div>
            </div>
          </div>

          <div className="recipe_banner">
            <p className="recipe_banner-title">Don't forget to eat healthy food</p>
            <img src="/images/ads2.png" alt="" />
            <p className="recipe_banner-link">www.foodieland.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Recipes;