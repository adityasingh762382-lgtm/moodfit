function login()
createChart();
 {
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;

  if (email === "admin" && pass === "1234") {
    document.getElementById("login").style.display = "none";
    document.getElementById("home").style.display = "block";
  } else {
    alert("Wrong Login!");
  }
}

function logout() {
  document.getElementById("home").style.display = "none";
  document.getElementById("login").style.display = "block";
}
let chart;

function createChart() {
  const ctx = document.getElementById('myChart');

  chart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [{
        label: 'Mood Level',
        data: [2, 3, 4, 3, 5, 4, 2],
        borderWidth: 3,
        tension: 0.4
      }]
    },
    options: {
      plugins: {
        legend: {
          labels: { color: "white" }
        }
      },
      scales: {
        x: {
          ticks: { color: "white" }
        },
        y: {
          ticks: { color: "white" }
        }
      }
    }
  });
}