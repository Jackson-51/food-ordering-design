const radius = window.innerWidth > 768 ? 220 : 200; 
const images = document.querySelectorAll(".food span");
const leftArrow = document.querySelector(".control .left");
const rightArrow = document.querySelector(".control .right");
const food = document.querySelector(".blob .food");
const centerImage = document.querySelector(".blob > img");
const price = document.querySelector(".description h1");
const foodName = document.querySelector(".description h3");
const ingredient = document.querySelector(".description small");
const animate = document.querySelector(".description");
const total = images.length;
const allImage = ["images/food1.png",
                  "images/food2.png",
                  "images/food3.png",
                  "images/food4.png",
                  "images/food5.png",
                  "images/food6.png",
                  "images/food7.png",
                  "images/food8.png"]
const foodList = [
  {
    name: "Classic Cobb Salad", 
    description: "A Classic Cobb Salad combines crisp romaine lettuce, grilled chicken, crunchy bacon, avocado, hard-boiled eggs, juicy tomatoes, blue cheese crumbles, and tangy vinaigrette dressing.",
    price: "$12.99"
  },
  {
    name: "Mediterranean Grilled Chicken Salad", 
    description: "Mediterranean Grilled Chicken Salad features tender grilled chicken, mixed greens, cucumbers, cherry tomatoes, red onions, kalamata olives, feta cheese, fresh herbs, and lemon-olive oil dressing.",
    price: "$13.99"
  },
  {
    name: "Garlic Shrimp Fettuccine",
    description: "Garlic Shrimp Fettuccine includes buttery fettuccine noodles tossed with garlic-sautéed shrimp, Parmesan cheese, cream sauce, parsley, lemon zest, and a touch of black pepper.",
    price: "$15.99"
  },
  {
    name: "Garden Chicken Salad",
    description: "A Garden Chicken Salad combines grilled chicken breast, fresh spinach, cucumbers, carrots, bell peppers, cherry tomatoes, red onions, and light ranch or vinaigrette dressing.",
    price: "$11.99"
  },
  {
    name: "Shrimp Pasta Salad",
    description: "Shrimp Pasta Salad combines tender shrimp, rotini pasta, cherry tomatoes, cucumbers, red onions, bell peppers, celery, fresh parsley, and a creamy lemon-herb dressing.",
    price: "$14.49"
  },
  {
    name : "Shrimp Pad Thai",
    description: "Shrimp Pad Thai features rice noodles stir-fried with shrimp, eggs, bean sprouts, green onions, crushed peanuts, garlic, tamarind sauce, lime, and a touch of chili.",
    price: "$15.49"
  },
  {
    name: "Southern Chicken Bowl",
    description: "A Southern Chicken Bowl includes seasoned grilled chicken, brown rice, black beans, corn, sautéed greens, avocado, shredded cheddar, tomatoes, and tangy barbecue ranch sauce.",
    price: "$12.49"
  },
  {
    name: "Roasted Chicken & Veggie Bowl",
    description: "Roasted Chicken & Veggie Bowl combines oven-roasted chicken, quinoa, zucchini, carrots, bell peppers, broccoli, red onions, garlic, olive oil, and a drizzle of balsamic glaze.",
    price: "$12.99"
  }
]
images.forEach((img, i) => {
  const angle = (2 * Math.PI * i) / total; 
  const x = radius * Math.cos(angle);
  const y = radius * Math.sin(angle);
  let deg = angle * (180 / Math.PI) + 90;

  img.style.transform = `translate(${x}px, ${y}px) rotate(${deg}deg)`;
});

let currentRotation = 0;

const updateCenterImage = () => {
  const total = allImage.length;
  const offset = 6;
  const steps = Math.round(currentRotation / 45);
  const topIndex = (offset - steps + total) % total;
  centerImage.src = allImage[topIndex];
  handleFoodContent(topIndex);
};

const rotate = (a) => {
  currentRotation += a * 45;
  food.style.transform = `rotate(${currentRotation}deg)`;
  updateCenterImage();
};

leftArrow.addEventListener('click', () => rotate(-1));
rightArrow.addEventListener('click', () => rotate(1));

const handleFoodContent = (i) => {
  price.textContent = foodList[i].price;
  foodName.textContent = foodList[i].name;
  ingredient.textContent = foodList[i].description;
  animate.classList.remove("slide");
  void animate.offsetWidth;
  animate.classList.add("slide");
}

updateCenterImage();
