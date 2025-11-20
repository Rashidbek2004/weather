const api = "";

const key = "0858367bb23f7ff896731c96c0e21101";

const form = document.querySelector("form");
const input = document.querySelector("input");
const cards = document.querySelector(".cards");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  getData(
    `https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid=${key}&units=metric`
  );
});

const getData = async (link) => {
  const req = await fetch(link);
  const data = await req.json();
  writeData(data);
};

const writeData = (info) => {
  cards.innerHTML = "";

  cards.innerHTML += `
        <div class="images">
          <div class="foto">
            <img src="./imgs/3982205.png" alt="" />
          </div>
          <div class="gradus">
            <span>${info?.main.temp}*C</span>
          </div>
          <div class="sityName">${info?.name}</div>
        </div>
        <div class="prosentWeather">
          <div class="row1">
            <img src="./imgs/istockphot.jpg" alt="" />
            <div class="box">
              <h4>75%</h4>
              <h4>humidity</h4>
            </div>
          </div>
          <div class="row">
            <img src="./imgs/istockphot.jpg" alt="" />
            <div class="box">
              <h4>5 km/h</h4>
              <span>speed </span>
              <span>wind </span>
            </div>
          </div>
        </div>
      `;
};
