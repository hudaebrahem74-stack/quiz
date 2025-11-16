const mealContainer = document.getElementById("mealContainer");
const loading = document.getElementById("loading");
const sidebar = document.getElementById("sidebar");
const openSidebarBtn = document.getElementById("openSidebar");
const closeSidebarBtn = document.getElementById("closeSidebar");

function showLoading() { loading.classList.remove("hidden"); }
function hideLoading() { loading.classList.add("hidden"); }
openSidebarBtn.onclick = () => sidebar.classList.add("open");
closeSidebarBtn.onclick = () => sidebar.classList.remove("open");

async function getMeals() {
    showLoading();
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`);
    let data = await res.json();
    displayMeals(data.meals);
    hideLoading();
}



function displayMeals(meals) {
    mealContainer.innerHTML = "";
    meals.forEach(meal => {
        let item = `
            <div class="meal">
                <img src="${meal.strMealThumb}" alt="">
                <div class="layer">
                    <h3>${meal.strMeal}</h3>
                </div>
            </div>
        `;
        mealContainer.innerHTML += item;
    });
}
getMeals();
