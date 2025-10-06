// fetch_temperature.js
const url =
  "https://api.thingspeak.com/channels/3086814/feeds.json?api_key=AZRLTE00QTYBXVOJ&results=50";

// lataa Google Charts
google.charts.load("current", {packages: ["corechart"]});
google.charts.setOnLoadCallback(init);

function init() {
  fetch(url)
    .then((r) => r.json())
    .then((data) => {
      const feeds = data.feeds || [];

      // -> DataTable: [Date, Number]
      const rows = feeds
        .map((feed) => [new Date(feed.created_at), parseFloat(feed.field1)])
        .filter(([, temp]) => !Number.isNaN(temp));

      const table = new google.visualization.DataTable();
      table.addColumn("datetime", "Time");
      table.addColumn("number", "Temperature (°C)");
      table.addRows(rows);

      const opts = {
        legend: {position: "bottom"},
        hAxis: {title: "Time"},
        vAxis: {title: "Temperature (°C)"},
        curveType: "function", // pehmeä viiva; poista jos et halua
      };

      const chart = new google.visualization.LineChart(
        document.getElementById("chart")
      );
      chart.draw(table, opts);
    })
    .catch((err) => {
      console.error("Error fetching data", err);
      document.getElementById("chart").innerText = "Error loading data";
    });
}
