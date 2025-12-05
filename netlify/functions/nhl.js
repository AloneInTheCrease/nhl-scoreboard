// netlify/functions/nhl.js
export async function handler(event, context) {
  try {
    const live = await fetch("https://site.api.espn.com/apis/v2/sports/hockey/nhl/scoreboard");
    const liveData = await live.json();

    const upcoming = await fetch("https://site.api.espn.com/apis/site/v2/sports/hockey/nhl/scoreboard?dates=now");
    const upcomingData = await upcoming.json();

    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        live: liveData,
        upcoming: upcomingData
      })
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Serverless function failed.", details: err.message })
    };
  }
}
